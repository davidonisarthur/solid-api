import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { InMemoryCheckInsRepository } from "@/repositories/in-memory/in-memory-check-ins-repository";
import { GetUserCheckInsHistoryUseCase } from "./get-user-check-ins-history";

let checkInsRepository: InMemoryCheckInsRepository;
let getUserCheckInsHistoryUseCase: GetUserCheckInsHistoryUseCase;

describe("Get user check-ins history use-case", () => {
  beforeEach(() => {
    checkInsRepository = new InMemoryCheckInsRepository();
    getUserCheckInsHistoryUseCase = new GetUserCheckInsHistoryUseCase(
      checkInsRepository,
    );
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should be able to get only the user's check-ins, newest first", async () => {
    vi.setSystemTime(new Date(2026, 0, 1));
    await checkInsRepository.create({ userId: "user-01", gymId: "gym-01" });

    vi.setSystemTime(new Date(2026, 0, 2));
    await checkInsRepository.create({ userId: "user-01", gymId: "gym-02" });
    await checkInsRepository.create({ userId: "user-02", gymId: "gym-03" });

    const { checkIns } = await getUserCheckInsHistoryUseCase.execute({
      userId: "user-01",
      page: 1,
    });

    expect(checkIns.map((checkIn) => checkIn.gymId)).toEqual([
      "gym-02",
      "gym-01",
    ]);
  });

  it("should paginate the history with 20 check-ins per page", async () => {
    for (let i = 1; i <= 22; i++) {
      vi.setSystemTime(new Date(2026, 0, i));
      await checkInsRepository.create({ userId: "user-01", gymId: `gym-${i}` });
    }

    const firstPage = await getUserCheckInsHistoryUseCase.execute({
      userId: "user-01",
      page: 1,
    });
    const secondPage = await getUserCheckInsHistoryUseCase.execute({
      userId: "user-01",
      page: 2,
    });

    expect(firstPage.checkIns).toHaveLength(20);
    expect(secondPage.checkIns.map((checkIn) => checkIn.gymId)).toEqual([
      "gym-2",
      "gym-1",
    ]);
  });
});
