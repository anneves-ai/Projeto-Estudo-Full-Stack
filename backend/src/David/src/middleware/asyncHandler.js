export function asyncHandler(handler) {
  if (typeof handler !== "function") {
    throw new TypeError(
      "O asyncHandler precisa receber uma função."
    );
  }

  return function asyncMiddleware(
    request,
    response,
    next
  ) {
    return Promise.resolve(
      handler(request, response, next)
    ).catch(next);
  };
}