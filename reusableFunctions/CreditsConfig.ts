export async function getCredits(playtestType: string, targetingType: string, noOfPlaytesters: number, numberOfSessions: number, playtest_with_audio_needed: boolean): Promise<number> {
    if (playtestType === "playtest" && targetingType === "standard" && numberOfSessions === 1 && playtest_with_audio_needed === true) {
        return noOfPlaytesters * 1.00;
    } else if (playtestType === "playtest" && targetingType === "advanced" && numberOfSessions === 1 && playtest_with_audio_needed === true) {
        return noOfPlaytesters * 1.50;
    } else if (playtestType === "playtest" && targetingType === "standard" && numberOfSessions === 1 && playtest_with_audio_needed === false) {
        return noOfPlaytesters * 0.75;
    } else if (playtestType === "playtest" && targetingType === "advanced" && numberOfSessions === 1 && playtest_with_audio_needed === false) {
        return noOfPlaytesters * 1.00;
    } else if (playtestType === "playtest" && targetingType === "standard" && numberOfSessions > 1 && playtest_with_audio_needed === true) {
        return noOfPlaytesters * 1.00 * numberOfSessions * noOfPlaytesters + 5.00;
    } else if (playtestType === "playtest" && targetingType === "advanced" && numberOfSessions > 1 && playtest_with_audio_needed === true) {
        return noOfPlaytesters * 1.50 * numberOfSessions * noOfPlaytesters + 5.00;
    } else if (playtestType === "playtest" && targetingType === "standard" && numberOfSessions > 1 && playtest_with_audio_needed === false) {

        return noOfPlaytesters * 0.75 * numberOfSessions * noOfPlaytesters + 5.00;
    } else if (playtestType === "playtest" && targetingType === "advanced" && numberOfSessions > 1 && playtest_with_audio_needed === false) {
        return noOfPlaytesters * 1.00 * numberOfSessions * noOfPlaytesters + 5.00;
    } else if (playtestType === "byop" && targetingType === "none" && numberOfSessions === 1 && playtest_with_audio_needed === true) {
        return noOfPlaytesters * 0.20;
    } else if (playtestType === "byop" && targetingType === "none" && numberOfSessions === 1 && playtest_with_audio_needed === false) {
        return noOfPlaytesters * 0.10;
    } else if (playtestType === "byop" && targetingType === "none" && numberOfSessions > 1 && playtest_with_audio_needed === true) {
        return noOfPlaytesters * 0.20 * numberOfSessions * noOfPlaytesters + 5.00;
    } else if (playtestType === "byop" && targetingType === "none" && numberOfSessions > 1 && playtest_with_audio_needed === false) {
        return noOfPlaytesters * 0.10 * numberOfSessions * noOfPlaytesters + 5.00;
    } else if (playtestType === "byop_survey") {
        return noOfPlaytesters * 0.10;
    } else if (playtestType === "byop_concept_test") {
        return noOfPlaytesters * 0.20;
    } else if (playtestType === "byop_survey") {
        return noOfPlaytesters * 0.05;
    } else if (playtestType === "byop_concept_test") {
        return noOfPlaytesters * 0.10;
    } else if (playtestType === "survey") {
        return noOfPlaytesters * 0.15;
    }
    return 0;
}

