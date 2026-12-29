import { InMemoryCheckInsRepository } from "@/repositories/in-memory/in-memory-check-ins-repository";
import { describe, expect, it } from "vitest";
import { GetUserMetricsUseCase } from "./get-user-metrics";

describe("Get user metrics use case", () => {
  it("should count only the user's check-ins", async () => {
    const checkInsRepository = new InMemoryCheckInsRepository();
    const sut = new GetUserMetricsUseCase(checkInsRepository);

    await checkInsRepository.create({ userId: "user-1", gymId: "gym-1" });
    await checkInsRepository.create({ userId: "user-1", gymId: "gym-2" });
    await checkInsRepository.create({ userId: "user-2", gymId: "gym-1" });

    const { checkInsCount } = await sut.execute({ userId: "user-1" });

    expect(checkInsCount).toBe(2);
  });
});
