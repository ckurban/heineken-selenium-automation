const PollUntil = require("poll-until-promise");
module.exports = new class PollingUtility {

    async pollUntil(callback) {
        const pollingOptions = {
            timeout: envConfig.defaultPollingUtilityTime
        };

        await new PollUntil(pollingOptions)
            .tryEvery(1000)
            .execute(() => {
                return callback();
            })
            .catch((err) => {
               logger.error(err)
            });
    }

};
