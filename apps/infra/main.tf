############################################
#  ALL-PUBLIC MINIMAL K3s + ALB (2 AZs)   #
#  - 1 VPC, 2 public subnets (AZ1, AZ2)   #
#  - IGW + single public route table      #
#  - ONE permissive Security Group        #
#  - Public k3s_server (control-plane)    #
#  - Public workers in ASG                #
#  - ALB em subnets públicas -> NodePort  #
############################################

terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.55"
    }
  }
}

################################
# -------- PROVIDER ---------- #
################################
provider "aws" {
  region = var.region
}

###############################
# --------- VARIABLES --------#
###############################
variable "region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "az" {
  description = "AZ 1"
  type        = string
  default     = "us-east-1a"
}

variable "az2" {
  description = "AZ 2"
  type        = string
  default     = "us-east-1b"
}

variable "vpc_cidr" {
  type    = string
  default = "10.0.0.0/16"
}

variable "public1_cidr" {
  type    = string
  default = "10.0.1.0/24"
}

variable "public2_cidr" {
  type    = string
  default = "10.0.2.0/24"
}

variable "key_name" {
  description = "EC2 KeyPair"
  type        = string
  default     = "aws-lab-keypair"
}

variable "server_ami_id" {
  description = "AMI p/ k3s_server (ex.: Ubuntu)"
  type        = string
  default     = "ami-05e8c1b25f3096246"
}

variable "app_ami_id" {
  description = "AMI p/ workers"
  type        = string
  default     = "ami-05e8c1b25f3096246"
}

variable "instance_type_server" {
  type    = string
  default = "m5.large"
}

variable "instance_type_worker" {
  type    = string
  default = "m5.large"
}

variable "k3s_token" {
  description = "k3s node-token (deixe vazio no 1º apply)"
  type        = string
  default     = ""
}

variable "ingress_http_nodeport" {
  description = "NodePort HTTP do ingress-nginx"
  type        = number
  default     = 30080
}

variable "alb_health_path" {
  description = "Health check path no Ingress"
  type        = string
  default     = "/events/v1/health-check" ####### health check do ALB (checa se os containers estão funcionando)
}

variable "s3_bucket_name" {
  description = "Nome do bucket S3 para o frontend."
  type        = string
}

variable "iam_instance_profile_name" {
  description = "Nome do IAM Instance Profile para as instâncias EC2 (Ex: LabInstanceProfile)"
  type        = string
  default     = "LabInstanceProfile" # Valor padrão para o AWS Learner Lab
}

variable "monitoring_values_yaml" {
  description = "Conteúdo do arquivo YAML de values para o kube-prometheus-stack"
  type        = string
  default     = ""
}

###############################
# --------- LOCALS -----------#
###############################
locals {
  has_token    = length(trim(var.k3s_token, " ")) > 0
  asg_min      = local.has_token ? 5 : 0
  asg_desired  = local.has_token ? 5 : 0
  asg_max      = local.has_token ? 12 : 0
  tags = {
    Project = "all-public-k3s"
  }
}

###############################
# -------- NETWORK -----------#
###############################
resource "aws_vpc" "main" {
  cidr_block           = var.vpc_cidr
  enable_dns_support   = true
  enable_dns_hostnames = true
  tags = merge(local.tags, { Name = "vpc-main" })
}

resource "aws_internet_gateway" "igw" {
  vpc_id = aws_vpc.main.id
  tags   = merge(local.tags, { Name = "igw" })
}

resource "aws_subnet" "public_az1" {
  vpc_id                  = aws_vpc.main.id
  availability_zone       = var.az
  cidr_block              = var.public1_cidr
  map_public_ip_on_launch = true
  tags = merge(local.tags, { Name = "public-az1" })
}

resource "aws_subnet" "public_az2" {
  vpc_id                  = aws_vpc.main.id
  availability_zone       = var.az2
  cidr_block              = var.public2_cidr
  map_public_ip_on_launch = true
  tags = merge(local.tags, { Name = "public-az2" })
}

resource "aws_route_table" "public_rt" {
  vpc_id = aws_vpc.main.id
  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.igw.id
  }
  tags = merge(local.tags, { Name = "rt-public" })
}

resource "aws_route_table_association" "public_az1_assoc" {
  subnet_id      = aws_subnet.public_az1.id
  route_table_id = aws_route_table.public_rt.id
}

resource "aws_route_table_association" "public_az2_assoc" {
  subnet_id      = aws_subnet.public_az2.id
  route_table_id = aws_route_table.public_rt.id
}

###############################
# ---- ONE OPEN SG (ALL) -----#
###############################
resource "aws_security_group" "open_all" {
  name        = "open-all"
  description = "Permissive SG"
  vpc_id      = aws_vpc.main.id

  ingress {
    description = "ALL IN"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    description = "ALL OUT"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = merge(local.tags, { Name = "sg-open-all" })
}

###############################
# ---------- ALB -------------#
###############################
resource "aws_lb" "alb" {
  name                        = "apps-alb"
  internal                    = false
  load_balancer_type          = "application"
  security_groups             = [aws_security_group.open_all.id]
  subnets                     = [aws_subnet.public_az1.id, aws_subnet.public_az2.id]
  enable_deletion_protection  = false

  access_logs {
    bucket  = aws_s3_bucket.alb_logs.bucket
    prefix  = "alb"
    enabled = true
  }

  tags = merge(local.tags, { Name = "alb" })
}

resource "aws_lb_target_group" "apps_tg" {
  name        = "apps-tg"
  port        = var.ingress_http_nodeport
  protocol    = "HTTP"
  vpc_id      = aws_vpc.main.id
  target_type = "instance"

  health_check {
    enabled             = true
    path                = var.alb_health_path
    matcher             = "200-399"
    interval            = 15
    timeout             = 5
    healthy_threshold   = 2
    unhealthy_threshold = 2
  }

  tags = merge(local.tags, { Name = "tg-nodeport" })
}

resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.alb.arn
  port              = 80
  protocol          = "HTTP"
  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.apps_tg.arn
  }
}

################################
# ------- Bastion K6 ----------#
################################

# Bastion k6 EC2 instances
resource "aws_instance" "bastion_k6" {
  count                       = 3
  ami                         = var.server_ami_id
  instance_type               = var.instance_type_server
  subnet_id                   = element([aws_subnet.public_az1.id, aws_subnet.public_az2.id], count.index % 2)
  key_name                    = var.key_name
  vpc_security_group_ids      = [aws_security_group.open_all.id]
  associate_public_ip_address = true
  monitoring                  = true
  iam_instance_profile        = var.iam_instance_profile_name
  user_data = base64encode(templatefile("${path.module}/templates/user_data_bastion.sh.tpl", {
    # passe variáveis se seus templates exigirem
  }))
  tags = merge(local.tags, { Name = "bastion_k6-${count.index + 1}" })
}

################################
# ------- K3S SERVER ----------#
################################
resource "aws_instance" "k3s_server" {
  ami                    = var.server_ami_id
  instance_type          = var.instance_type_server
  key_name               = var.key_name
  vpc_security_group_ids = [aws_security_group.open_all.id]
  subnet_id              = aws_subnet.public_az1.id
  iam_instance_profile   = var.iam_instance_profile_name

  user_data = templatefile("${path.module}/templates/user_data_server.sh.tpl", {
    alb_dns_name           = aws_lb.alb.dns_name,
    monitoring_values_yaml = var.monitoring_values_yaml
  })

  tags = merge(local.tags, { Name = "k3s-server" })
}

################################
# ---- WORKER LAUNCH TEMPLATE -#
################################
resource "aws_launch_template" "workers_lt" {
  name_prefix   = "workers-lt-"
  image_id      = var.app_ami_id
  instance_type = var.instance_type_worker
  key_name      = var.key_name
  monitoring {
    enabled = true
  }
  iam_instance_profile {
    name = var.iam_instance_profile_name
  }

  network_interfaces {
    security_groups             = [aws_security_group.open_all.id]
    associate_public_ip_address = true
  }

  user_data = base64encode(templatefile("${path.module}/templates/user_data_agent.sh.tpl", {
    K3S_SERVER_URL = "https://${aws_instance.k3s_server.private_ip}:6443"
    K3S_TOKEN      = var.k3s_token
  }))

  tag_specifications {
    resource_type = "instance"
    tags          = merge(local.tags, { Role = "k3s-worker" })
  }

  tags = merge(local.tags, { Name = "workers-lt" })
}

################################
# -------- WORKERS ASG --------#
################################
resource "aws_autoscaling_group" "workers_asg" {
  name                      = "workers-asg"
  min_size                  = local.asg_min
  desired_capacity          = local.asg_desired
  max_size                  = local.asg_max
  vpc_zone_identifier       = [aws_subnet.public_az1.id, aws_subnet.public_az2.id]
  target_group_arns         = [aws_lb_target_group.apps_tg.arn]
  health_check_type         = "EC2"
  health_check_grace_period = 300 # deixar 5 min porque demora pra subir a EC2 (num. baixo gera "churn": desliga uma que nem ligou)

  launch_template {
    id      = aws_launch_template.workers_lt.id
    version = "$Latest"
  }

  lifecycle {
    create_before_destroy = true
  }

  tag {
    key                 = "Name"
    value               = "k3s-worker"
    propagate_at_launch = true
  }

  depends_on = [aws_lb_target_group.apps_tg, aws_instance.k3s_server]
}

##########################
# ---------- S3 ---------#
##########################

resource "aws_s3_bucket" "alb_logs" {
  bucket = "${var.s3_bucket_name}-alb-logs" # Create a unique name for ALB logs
  tags = {
    Name        = "s3_alb_logs_bucket"
    Environment = "dev"
  }
}

resource "aws_s3_bucket" "s3_frontend_bucket" {
  bucket = var.s3_bucket_name # must be globally unique
  tags = {
    Name        = "s3_frontend_bucket"
    Environment = "dev"
  }
}

# S3 website configuration (replaces deprecated bucket.website block)
resource "aws_s3_bucket_website_configuration" "s3_frontend_bucket_website" {
  bucket = aws_s3_bucket.s3_frontend_bucket.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "index.html"
  }
}

resource "aws_s3_bucket_policy" "public_read" {
  bucket = aws_s3_bucket.s3_frontend_bucket.id
  depends_on = [aws_s3_bucket_public_access_block.s3_frontend_bucket_pab]

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "${aws_s3_bucket.s3_frontend_bucket.arn}/*"
      }
    ]
  })
}

# Allow public website access (disable account-level public access block for this bucket)
resource "aws_s3_bucket_public_access_block" "s3_frontend_bucket_pab" {
  bucket = aws_s3_bucket.s3_frontend_bucket.id

  block_public_acls       = false
  block_public_policy     = false
  restrict_public_buckets = false
  ignore_public_acls      = false
}

resource "aws_s3_bucket_policy" "alb_logs_policy" {
  bucket = aws_s3_bucket.alb_logs.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          # AWS account ID for ELB logs in us-east-1
          AWS = "arn:aws:iam::127311923021:root"
        }
        Action   = "s3:PutObject"
        Resource = "${aws_s3_bucket.alb_logs.arn}/alb/*"
      },
    ]
  })
}


#################################
# ---------- DYNAMO DB ---------#
#################################

resource "aws_dynamodb_table" "Users" {
  name         = "Users"
  billing_mode = "PAY_PER_REQUEST" # on-demand pricing
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

resource "aws_dynamodb_table" "Events" {
  name         = "Events"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "PartitionKey"
  range_key    = "SortKey"
  attribute {
    name = "PartitionKey"
    type = "S"
  }
  attribute {
    name = "SortKey"
    type = "S"
  }
}

resource "aws_dynamodb_table" "Tickets" {
  name         = "Tickets"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}


####################################
# ---------- CLOUDWATCH -----------#
####################################

# Tópico SNS para enviar notificações de alarme
resource "aws_sns_topic" "alarms_topic" {
  name = "cloudwatch-alarms-topic"
  tags = merge(local.tags, { Name = "sns-alarms-topic" })
}

####################################
# ------ AUTOSCALING POLICIES -----#
####################################

resource "aws_autoscaling_policy" "scale_up" {
  name                   = "worker-asg-scale-up"
  autoscaling_group_name = aws_autoscaling_group.workers_asg.name
  adjustment_type        = "ChangeInCapacity"
  scaling_adjustment     = 1
  cooldown               = 300 # 5 minutos
}

resource "aws_autoscaling_policy" "scale_down" {
  name                   = "worker-asg-scale-down"
  autoscaling_group_name = aws_autoscaling_group.workers_asg.name
  adjustment_type        = "ChangeInCapacity"
  scaling_adjustment     = -1
  cooldown               = 300 # 5 minutos
}

####################################
# ---------- CLOUDWATCH -----------#
####################################

# Alarmes de CPU para o Auto Scaling Group dos workers
resource "aws_cloudwatch_metric_alarm" "worker_cpu_high_25" {
  alarm_name          = "worker-cpu-utilization-high-25"
  comparison_operator = "GreaterThanOrEqualToThreshold"
  evaluation_periods  = "2"
  metric_name         = "CPUUtilization"
  namespace           = "AWS/EC2"
  period              = "300"
  statistic           = "Average"
  threshold           = "25"
  alarm_description   = "Alarme quando a utilização de CPU dos workers for >= 25%"
  alarm_actions       = [aws_sns_topic.alarms_topic.arn]

  dimensions = {
    AutoScalingGroupName = aws_autoscaling_group.workers_asg.name
  }
}

resource "aws_cloudwatch_metric_alarm" "worker_cpu_high_50" {
  alarm_name          = "worker-cpu-utilization-high-50"
  comparison_operator = "GreaterThanOrEqualToThreshold"
  evaluation_periods  = "2"
  metric_name         = "CPUUtilization"
  namespace           = "AWS/EC2"
  period              = "60"
  statistic           = "Average"
  threshold           = "50"
  alarm_description   = "Alarme para escalar para CIMA (scale-up) quando a CPU for >= 50% por 2 min"
  alarm_actions       = [aws_autoscaling_policy.scale_up.arn]

  dimensions = {
    AutoScalingGroupName = aws_autoscaling_group.workers_asg.name
  }
}

resource "aws_cloudwatch_metric_alarm" "worker_cpu_low_20" {
  alarm_name          = "worker-cpu-utilization-low-20"
  comparison_operator = "LessThanOrEqualToThreshold"
  evaluation_periods  = "2"
  metric_name         = "CPUUtilization"
  namespace           = "AWS/EC2"
  period              = "300"
  statistic           = "Average"
  threshold           = "20"
  alarm_description   = "Alarme para escalar para BAIXO (scale-down) quando a CPU for <= 20%"
  alarm_actions       = [aws_autoscaling_policy.scale_down.arn]

  dimensions = {
    AutoScalingGroupName = aws_autoscaling_group.workers_asg.name
  }
}

resource "aws_cloudwatch_metric_alarm" "worker_cpu_high_70" {
  alarm_name          = "worker-cpu-utilization-high-70"
  comparison_operator = "GreaterThanOrEqualToThreshold"
  evaluation_periods  = "2"
  metric_name         = "CPUUtilization"
  namespace           = "AWS/EC2"
  period              = "300"
  statistic           = "Average"
  threshold           = "70"
  alarm_description   = "Alarme quando a utilização de CPU dos workers for >= 70%"
  alarm_actions       = [aws_sns_topic.alarms_topic.arn]

  dimensions = {
    AutoScalingGroupName = aws_autoscaling_group.workers_asg.name
  }
}

# Dashboard do CloudWatch
resource "aws_cloudwatch_dashboard" "main_dashboard" {
  dashboard_name = "PulseStage-Dashboard"
  dashboard_body = jsonencode({
    widgets = [
      {
        type   = "text",
        x      = 0,
        y      = 0,
        width  = 24,
        height = 1,
        properties = {
          markdown = "## Visão Geral da Infraestrutura PulseStage"
        }
      },
      {
        type   = "metric",
        x      = 0,
        y      = 1,
        width  = 8,
        height = 6,
        properties = {
          title  = "CPU Utilization - k3s_server",
          view   = "timeSeries",
          region = var.region,
          metrics = [
            ["AWS/EC2", "CPUUtilization", "InstanceId", aws_instance.k3s_server.id]
          ]
        }
      },
      {
        type   = "metric",
        x      = 8,
        y      = 1,
        width  = 8,
        height = 6,
        properties = {
          title  = "CPU Utilization - Bastion Instances",
          view   = "timeSeries",
          region = var.region,
          metrics = [
            ["AWS/EC2", "CPUUtilization", "InstanceId", aws_instance.bastion_k6[0].id],
            ["...", { "label" : "bastion_k6-2" }],
            ["AWS/EC2", "CPUUtilization", "InstanceId", aws_instance.bastion_k6[1].id],
            ["...", { "label" : "bastion_k6-3" }],
            ["AWS/EC2", "CPUUtilization", "InstanceId", aws_instance.bastion_k6[2].id]
          ]
        }
      },
      {
        type   = "metric",
        x      = 16,
        y      = 1,
        width  = 8,
        height = 6,
        properties = {
          title  = "CPU Utilization - Workers ASG (Avg)",
          view   = "timeSeries",
          region = var.region,
          metrics = [
            ["AWS/EC2", "CPUUtilization", "AutoScalingGroupName", aws_autoscaling_group.workers_asg.name]
          ]
        }
      },
      {
        type   = "text",
        x      = 0,
        y      = 7,
        width  = 24,
        height = 1,
        properties = {
          markdown = "### Métricas do Application Load Balancer"
        }
      },
      {
        type   = "metric",
        x      = 0,
        y      = 8,
        width  = 12,
        height = 6,
        properties = {
          title  = "Request Count & 5XX Errors",
          view   = "timeSeries",
          region = var.region,
          metrics = [
            ["AWS/ApplicationELB", "RequestCount", "LoadBalancer", element(split("/", aws_lb.alb.arn), 1)],
            [".", "HTTPCode_Target_5XX_Count", ".", "."]
          ]
        }
      },
      {
        type   = "metric",
        x      = 12,
        y      = 8,
        width  = 12,
        height = 6,
        properties = {
          title  = "Healthy/Unhealthy Hosts",
          view   = "timeSeries",
          region = var.region,
          metrics = [
            ["AWS/ApplicationELB", "HealthyHostCount", "TargetGroup", element(split("/", aws_lb_target_group.apps_tg.arn), 1), "LoadBalancer", element(split("/", aws_lb.alb.arn), 1)],
            [".", "UnHealthyHostCount", ".", ".", ".", "."]
          ]
        }
      },
      {
        type   = "text",
        x      = 0,
        y      = 14,
        width  = 24,
        height = 1,
        properties = {
          markdown = "### Métricas do DynamoDB"
        }
      },
      {
        type   = "metric",
        x      = 0,
        y      = 15,
        width  = 8,
        height = 6,
        properties = {
          title  = "Users Table - Consumed R/W Units",
          view   = "timeSeries",
          region = var.region,
          metrics = [
            ["AWS/DynamoDB", "ConsumedReadCapacityUnits", "TableName", aws_dynamodb_table.Users.name],
            [".", "ConsumedWriteCapacityUnits", ".", "."]
          ]
        }
      },
      {
        type   = "metric",
        x      = 8,
        y      = 15,
        width  = 8,
        height = 6,
        properties = {
          title  = "Events Table - Consumed R/W Units",
          view   = "timeSeries",
          region = var.region,
          metrics = [
            ["AWS/DynamoDB", "ConsumedReadCapacityUnits", "TableName", aws_dynamodb_table.Events.name],
            [".", "ConsumedWriteCapacityUnits", ".", "."]
          ]
        }
      },
      {
        type   = "metric",
        x      = 16,
        y      = 15,
        width  = 8,
        height = 6,
        properties = {
          title  = "Tickets Table - Consumed R/W Units",
          view   = "timeSeries",
          region = var.region,
          metrics = [
            ["AWS/DynamoDB", "ConsumedReadCapacityUnits", "TableName", aws_dynamodb_table.Tickets.name],
            [".", "ConsumedWriteCapacityUnits", ".", "."]
          ]
        }
      }
    ]
  })
}

###############################
# ---------- OUTPUTS ---------#
###############################
output "alb_dns" {
  description = "DNS público do ALB"
  value       = aws_lb.alb.dns_name
}

output "k3s_server_public_ip" {
  value = aws_instance.k3s_server.public_ip
}

output "k3s_server_private_ip" {
  value = aws_instance.k3s_server.private_ip
}

output "s3_frontend_bucket" {
  value = aws_s3_bucket.s3_frontend_bucket.bucket
}

output "s3_website_url" {
  description = "URL do site estático do S3"
  value       = aws_s3_bucket_website_configuration.s3_frontend_bucket_website.website_endpoint
}

# Output para IP público do bastion_k6
output "bastion_k6_ips" {
  description = "IPs públicos das instâncias bastion_k6 (k6)"
  value       = aws_instance.bastion_k6.*.public_ip
}
