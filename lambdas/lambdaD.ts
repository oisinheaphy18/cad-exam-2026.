/* eslint-disable import/extensions, import/no-absolute-path */
import { Handler } from "aws-lambda";
import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { unmarshall } from "@aws-sdk/util-dynamodb";
import { Order } from "../shared/types";

export const handler: Handler = async (event) => {
  console.log("Event ", JSON.stringify(event));

};
