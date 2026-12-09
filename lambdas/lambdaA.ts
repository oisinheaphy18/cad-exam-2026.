
/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event, VenueType, EventType } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  for (const record of event.Records) {
    const eventData = JSON.parse(record.Sns.Message) as Event;

    const venueType = record.Sns.MessageAttributes.venue_type.Value as VenueType;
    const eventType = record.Sns.MessageAttributes.event_type.Value as EventType;

    if (eventType === "Sport" && venueType === "Theatre") {
      throw new Error("Sport events cannot be held in Theatre venues");
    }

    const item: DBEventItem = {
      ...eventData,
      venueType: venueType,
      eventType: eventType,
      ticketsSold: 0,
    };

    await ddbDocClient.send(
      new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: item,
      })
    );
  }
};
