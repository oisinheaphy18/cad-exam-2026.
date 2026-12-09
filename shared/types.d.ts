export type VenueType = "Arena" | "Theatre" | "OpenAir";
export type EventType = "Concert" | "Comedy" | "Sport";

export type Event = {
  id: string;
  title: string;
  capacity: number;
  ticketPrice: number;
};

export type DBEventItem = Event & {
  venueType: VenueType;
  eventType: EventType;
  ticketsSold?: number;
};

export type Order = {
  orderId: number;
  customerName: string;
  detail: {
    eventId: string;
    quantity: number;
  };
};

