// A checked permission applies only to the current request; no sensitive input is persisted.
export const canSendConcern = (consent: boolean, concern: string, loading: boolean) =>
  consent === true && concern.trim().length >= 3 && concern.trim().length <= 1000 && !loading;