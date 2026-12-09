
/* eslint-disable import/extensions, import/no-absolute-path */
import { SQSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";
import { Order } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();
const snsClient = new SNSClient({ region: "eu-west-1" });

export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  for (const record of event.Records) {
    const order = JSON.parse(record.body) as Order;

    await ddbDocClient.send(
      new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: {
          ...order,
          timeStamp: new Date().toString(),
        },
      })
    );

    await snsClient.send(
      new PublishCommand({
        TopicArn: process.env.ORDERS_PLACED_TOPIC_ARN,
        Message: JSON.stringify({
          eventId: order.detail.eventId,
          quantity: order.detail.quantity,
        }),
      })
    );
  }
};
