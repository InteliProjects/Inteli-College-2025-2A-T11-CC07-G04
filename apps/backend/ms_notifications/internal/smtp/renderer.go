package smtp

import (
	"bytes"
	"html/template"
	texttmpl "text/template"
)

// Adicionar o render de HTML se quisermos mudar depois
type Renderer struct {
	html *template.Template
	txt  *texttmpl.Template
}

func NewRenderer(htmlGlob, textGlob string) (*Renderer, error) {
	var (
		htmlT *template.Template
		txtT  *texttmpl.Template
		err   error
	)
	if htmlGlob != "" {
		if htmlT, err = template.ParseGlob(htmlGlob); err != nil {
			return nil, err
		}
	}
	if textGlob != "" {
		if txtT, err = texttmpl.ParseGlob(textGlob); err != nil {
			return nil, err
		}
	}
	return &Renderer{html: htmlT, txt: txtT}, nil
}

func (r *Renderer) RenderHTML(name string, data any) (string, error) {
	if r.html == nil {
		return "", nil
	}
	var b bytes.Buffer
	if err := r.html.ExecuteTemplate(&b, name, data); err != nil {
		return "", err
	}
	return b.String(), nil
}
