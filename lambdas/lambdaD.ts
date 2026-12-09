
/* eslint-disable import/extensions, import/no-absolute-path */
import { SQSHandler } from "aws-lambda";
import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  for (const record of event.Records) {
    const message = JSON.parse(record.body) as {
      eventId: string;
      quantity: number;
    };

    await ddbDocClient.send(
      new UpdateCommand({
        TableName: process.env.TABLE_NAME,
        Key: {
          id: message.eventId,
        },
        UpdateExpression:
          "SET ticketsSold = if_not_exists(ticketsSold, :zero) + :quantity",
        ExpressionAttributeValues: {
          ":zero": 0,
          ":quantity": message.quantity,
        },
        ConditionExpression: "attribute_exists(id)",
      })
    );
  }
};
