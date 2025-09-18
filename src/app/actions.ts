'use server';

import { suggestFrames, type SuggestFramesInput } from "@/ai/flows/personalized-frame-suggestions";
import { tryOnFrames, type TryOnFramesInput } from "@/ai/flows/virtual-try-on-flow";

export async function getFrameSuggestions(input: SuggestFramesInput) {
    try {
        const result = await suggestFrames(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error getting frame suggestions:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to get suggestions. ${errorMessage}` };
    }
}

export async function getTryOnImage(input: TryOnFramesInput) {
    try {
        const result = await tryOnFrames(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error getting try-on image:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to get try-on image. ${errorMessage}` };
    }
}
