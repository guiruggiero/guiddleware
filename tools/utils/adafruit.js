// Import
import {createRetryClient} from "./axiosClient.js";

// Axios instance for Adafruit IO
const adafruitClient = createRetryClient({
  baseURL: "https://io.adafruit.com/api/v2/guiruggiero",
  timeout: 8000,
  headers: {"X-AIO-Key": process.env.ADAFRUIT_IO_KEY},
});

// Reads the sign's latest report from the `sign` feed
export const getSignState = async () => {
  const res = await adafruitClient.get("/feeds/sign/data/last");
  return {...JSON.parse(res.data.value), createdAt: res.data.created_at};
};

// Sends a command (e.g. "red:60") to the sign's `control` feed
export const sendSignCommand = async (value) => {
  await adafruitClient.post("/feeds/control/data", {value});
};
