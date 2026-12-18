// free signals: https://194-242-56-10.sslip.io/m/gh
import type { CommandContext } from '#base';

export type MiddlewareNext = () => Promise<void>;

export type CommandMiddleware = {
  name?: string;
  run: (ctx: CommandContext, next: MiddlewareNext) => Promise<void> | void;
};

export const createMiddleware = (options: CommandMiddleware): CommandMiddleware => options;
