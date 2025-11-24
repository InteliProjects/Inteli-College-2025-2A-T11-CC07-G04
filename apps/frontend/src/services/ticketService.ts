
// src/services/ticketService.ts

interface Event {
  id: string;
  name: string;
  date: {
    date: string;
  };
}

interface SelectedTicket {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface PurchasedTicket {
  orderId: string;
  purchaseDate: string;
  event: Event;
  selectedTickets: SelectedTicket[];
  totalAmount: number;
}

const TICKETS_STORAGE_KEY = 'my-tickets';

export const getTickets = (): PurchasedTicket[] => {
  const storedTickets = localStorage.getItem(TICKETS_STORAGE_KEY);
  console.log(storedTickets)
  return storedTickets ? JSON.parse(storedTickets) : [];
};

export const saveTicket = (ticketData: Omit<PurchasedTicket, 'orderId' | 'purchaseDate'>) => {
  const existingTickets = getTickets();
  const newTicket: PurchasedTicket = {
    ...ticketData,
    orderId: `pulse-stage-${Date.now()}`,
    purchaseDate: new Date().toISOString(),
  };
  const updatedTickets = [...existingTickets, newTicket];
  localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(updatedTickets));
};


