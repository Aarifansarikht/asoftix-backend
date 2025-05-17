export const handleResponse = (res, statusCode,success, message, data) => {
  return res.status(statusCode).json({
    success,
    message,
    data
  });
}