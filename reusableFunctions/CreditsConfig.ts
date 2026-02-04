export async function getCredits(playtestType: string, targetingType: string, noOfPlaytesters: number, numberOfSessions: number, playtest_with_audio_needed: boolean): Promise<number> {
    if (playtestType === "playtest" && targetingType === "standard" && numberOfSessions === 1 && playtest_with_audio_needed === true) {
        return Math.round(noOfPlaytesters * 1.00 * 100) / 100;
    } else if (playtestType === "playtest" && targetingType === "advanced" && numberOfSessions === 1 && playtest_with_audio_needed === true) {
        return Math.round(noOfPlaytesters * 1.50 * 100) / 100;
    } else if (playtestType === "playtest" && targetingType === "standard" && numberOfSessions === 1 && playtest_with_audio_needed === false) {
        return Math.round(noOfPlaytesters * 0.75 * 100) / 100;
    } else if (playtestType === "playtest" && targetingType === "advanced" && numberOfSessions === 1 && playtest_with_audio_needed === false) {
        return Math.round(noOfPlaytesters * 1.00 * 100) / 100;
    } else if (playtestType === "playtest" && targetingType === "standard" && numberOfSessions > 1 && playtest_with_audio_needed === true) {
        return Math.round((noOfPlaytesters * 1.00 * numberOfSessions + 5.00) * 100) / 100;
    } else if (playtestType === "playtest" && targetingType === "advanced" && numberOfSessions > 1 && playtest_with_audio_needed === true) {
        return Math.round((noOfPlaytesters * 1.50 * numberOfSessions + 5.00) * 100) / 100;
    } else if (playtestType === "playtest" && targetingType === "standard" && numberOfSessions > 1 && playtest_with_audio_needed === false) {

        return Math.round((noOfPlaytesters * 0.75 * numberOfSessions + 5.00) * 100) / 100;
    } else if (playtestType === "playtest" && targetingType === "advanced" && numberOfSessions > 1 && playtest_with_audio_needed === false) {
        return Math.round((noOfPlaytesters * 1.00 * numberOfSessions + 5.00) * 100) / 100;
    } else if (playtestType === "byop" && targetingType === "none" && numberOfSessions === 1 && playtest_with_audio_needed === true) {
        return Math.round(noOfPlaytesters * 0.20 * 100) / 100;
    } else if (playtestType === "byop" && targetingType === "none" && numberOfSessions === 1 && playtest_with_audio_needed === false) {
        return Math.round(noOfPlaytesters * 0.10 * 100) / 100;
    } else if (playtestType === "byop" && targetingType === "none" && numberOfSessions > 1 && playtest_with_audio_needed === true) {
        return Math.round((noOfPlaytesters * 0.20 * numberOfSessions + 5.00) * 100) / 100;
    } else if (playtestType === "byop" && targetingType === "none" && numberOfSessions > 1 && playtest_with_audio_needed === false) {
        return Math.round((noOfPlaytesters * 0.10 * numberOfSessions + 5.00) * 100) / 100;
    } else if (playtestType === "byop_survey") {
        return Math.round(noOfPlaytesters * 0.05 * 100) / 100;
    } else if (playtestType === "byop_concept_test") {
        return Math.round(noOfPlaytesters * 0.20 * 100) / 100;
    } else if (playtestType === "survey" && targetingType === "standard") {
        return Math.round(noOfPlaytesters * 0.10 * 100) / 100;
    } else if (playtestType === "survey" && targetingType === "advanced") {
        return Math.round(noOfPlaytesters * 0.15 * 100) / 100;
    }
    else if (playtestType === "concept_test" && targetingType === "standard") {
        return Math.round(noOfPlaytesters * 1.00 * 100) / 100;
    }
    else if (playtestType === "concept_test" && targetingType === "advanced") {
        return Math.round(noOfPlaytesters * 1.50 * 100) / 100;
    }
    return 0;
}

