declare module "mongoose" {
  export const Schema: any;
  export function model(name: string, schema: any): any;
}

declare module "node-cron" {
  const cron: {
    schedule(expression: string, callback: () => void): void;
  };

  export default cron;
}
