export class ContextPrioritizer {
  /**
   * Prioritizes and reorders context fields based on user preferences.
   * Fields matching high-preference areas are surfaced first.
   * @param context - The full context object
   * @param userPreferences - User preference settings
   */
  prioritize(
    context: Record<string, unknown>,
    userPreferences: Record<string, unknown>,
  ): Record<string, unknown> {
    const preferredAreas = (userPreferences.focusAreas as string[]) ?? ['sleep'];
    const priorityOrder = (userPreferences.priorityOrder as string[]) ?? [];

    const prioritized: Record<string, unknown> = {};
    const remaining: Record<string, unknown> = {};

    // Separate context into prioritized and remaining
    for (const [key, value] of Object.entries(context)) {
      const keyLower = key.toLowerCase();
      const isPreferred = preferredAreas.some((area) => keyLower.includes(area.toLowerCase()));
      const isPriority = priorityOrder.some((p) => keyLower.includes(p.toLowerCase()));

      if (isPreferred || isPriority) {
        prioritized[key] = value;
      } else {
        remaining[key] = value;
      }
    }

    // Return prioritized fields first, then remaining
    return { ...prioritized, ...remaining };
  }
}
