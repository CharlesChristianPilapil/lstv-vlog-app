interface Config {
    port: number;
    nodeEnv: string;
    accessTokenSecret: string;
    refreshTokenSecret: string;
}

const config: Config = {
    port: Number(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    accessTokenSecret: process.env.ACCESS_TOKEN_SECRET || 'access-token-sectet',
    refreshTokenSecret:
        process.env.REFRESH_TOKEN_SECRET || 'refresh-token-secret',
};

export default config;
