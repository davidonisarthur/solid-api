import { InMemoryCheckInsRepository } from "@/repositories/in-memory/in-memory-check-ins-repository";
import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CheckInUseCase } from "./checkin";
import { MaxDistanceError } from "./errors/max-distance-error";
import { MaxNumberOfCheckInsError } from "./errors/max-number-of-check-ins-error";
import { ResourceNotFoundError } from "./errors/resource-not-found-error";

const location = { userLatitude: -23.55052, userLongitude: -46.633308 };

describe("Check-in Use Case", () => {
  let sut: CheckInUseCase;

  beforeEach(() => {
    const gymsRepository = new InMemoryGymsRepository();

    for (const id of ["gym-1", "gym-2"]) {
      gymsRepository.gyms.push({
        id,
        title: id,
        description: null,
        phone: null,
        latitude: String(location.userLatitude),
        longitude: String(location.userLongitude),
        checkIns: [],
      });
    }

    sut = new CheckInUseCase(new InMemoryCheckInsRepository(), gymsRepository);
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 20, 8, 0, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should be able to check in", async () => {
    const { checkIn } = await sut.execute({
      userId: "user-1",
      gymId: "gym-1",
      ...location,
    });

    expect(checkIn.id).toEqual(expect.any(String));
  });

  it("should not be able to check in twice on the same day", async () => {
    await sut.execute({ userId: "user-1", gymId: "gym-1", ...location });

    await expect(
      sut.execute({ userId: "user-1", gymId: "gym-2", ...location }),
    ).rejects.toBeInstanceOf(MaxNumberOfCheckInsError);
  });

  it("should be able to check in again on another day", async () => {
    await sut.execute({ userId: "user-1", gymId: "gym-1", ...location });

    vi.setSystemTime(new Date(2026, 0, 21, 8, 0, 0));

    const { checkIn } = await sut.execute({
      userId: "user-1",
      gymId: "gym-1",
      ...location,
    });

    expect(checkIn.id).toEqual(expect.any(String));
  });

  it("should not be able to check in far from the gym", async () => {
    // ~111 m ao norte da academia
    await expect(
      sut.execute({
        userId: "user-1",
        gymId: "gym-1",
        ...location,
        userLatitude: location.userLatitude + 0.001,
      }),
    ).rejects.toBeInstanceOf(MaxDistanceError);
  });

  it("should not be able to check in at a gym that does not exist", async () => {
    await expect(
      sut.execute({ userId: "user-1", gymId: "unknown", ...location }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });
});
