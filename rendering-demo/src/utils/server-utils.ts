import "server-only";

export const serverSideFunction = () => {
  console.log("server file");
  return "server result";
};
