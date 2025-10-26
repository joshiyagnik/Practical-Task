export const processPayment = async (amount) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isSuccessful = Math.random() < 0.9;

      if (isSuccessful) {
        resolve({
          success: true,
          transactionId:
            "TXN_" + Math.random().toString(36).substr(2, 9).toUpperCase(),
          amount: amount,
          timestamp: new Date().toISOString(),
        });
      } else {
        reject({
          success: false,
          error: "Payment processing failed",
          errorCode: "PAYMENT_FAILED",
        });
      }
    }, 1000);
  });
};
