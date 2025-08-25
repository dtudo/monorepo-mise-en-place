import { Handler } from 'aws-lambda';
import { HandlerRequest } from './types/handler-request';
import { HandlerResponse } from './types/handler-response';

export const handler: Handler<HandlerRequest, HandlerResponse> = (
  event,
): Promise<HandlerResponse> => {
  console.log('Received event:', event);

  const rawName = event.name;
  const name = rawName && rawName.trim() !== '' ? rawName : 'noname';

  const response = {
    statusCode: 200,
    body: JSON.stringify({
      message: `Hello ${name}!`,
    }),
  };

  return Promise.resolve(response);
};
