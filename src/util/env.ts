const ENV = {
  API_ACCESS_KEY: import.meta.env.REACT_APP_API_ACCESS_KEY as string,
  API_URL: import.meta.env.REACT_APP_API_URL as string,
  BUCKET_HREF: import.meta.env.REACT_APP_BUCKET_HREF as string,
  BUCKET_PREFIX: import.meta.env.REACT_APP_BUCKET_PREFIX as string,
  BUCKET: import.meta.env.REACT_APP_BUCKET as string,
  COGNITO_IDENTITY: import.meta.env.REACT_APP_COGNITO_IDENTITY as string,
  REGION: import.meta.env.REACT_APP_REGION as string,
};

console.log("ENV", ENV);

export default ENV;
