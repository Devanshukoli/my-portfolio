import type { IncomingMessage, ServerResponse } from "node:http";
import identity from "../src/data/identity.json";

type JsonRes = ServerResponse & {
  status: (code: number) => JsonRes;
  json: (body: unknown) => void;
};

export default function handler(_req: IncomingMessage, res: JsonRes) {
  res.status(200).json(identity);
}
