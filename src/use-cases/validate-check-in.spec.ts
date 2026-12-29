import { InMemoryCheckInsRepository } from "@/repositories/in-memory/in-memory-check-ins-repository";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CheckInAlreadyValidatedError } from "./errors/check-in-already-validated-error";
import { LateCheckInValidationError } from "./errors/late-check-in-validation-error";
import { ResourceNotFoundError } from "./errors/resource-not-found-error";
import { ValidateCheckInUseCase } from "./validate-check-in";

const createdAt = new Date(2026, 0, 20, 8, 0, 0);
const minutesLater = (minutes: number) =>
  new Date(createdAt.getTime() + minutes * 60_000);

describe("Validate Check-in Use Case", () => {
  let checkInsRepository: InMemoryCheckInsRepository;
  let sut: ValidateCheckInUseCase;
  let checkInId: string;

  beforeEach(async () => {
    vi.useFakeTimers();
    vi.setSystemTime(createdAt);

    checkInsRepository = new InMemoryCheckInsRepository();
    sut = new ValidateCheckInUseCase(checkInsRepository);

    const checkIn = await checkInsRepository.create({
      userId: "user-1",
      gymId: "gym-1",
    });
    checkInId = checkIn.id;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should be able to validate a check-in up to 20 minutes", async () => {
    vi.setSystemTime(minutesLater(20));

    await sut.execute({ checkInId });

    const checkIn = await checkInsRepository.findById(checkInId);
    expect(checkIn?.validatedAt).toEqual(minutesLater(20));
  });

  it("should not be able to validate after 20 minutes", async () => {
    vi.setSystemTime(minutesLater(21));

    await expect(sut.execute({ checkInId })).rejects.toBeInstanceOf(
      LateCheckInValidationError,
    );
  });

  it("should not be able to validate the same check-in twice", async () => {
    await sut.execute({ checkInId });

    await expect(sut.execute({ checkInId })).rejects.toBeInstanceOf(
      CheckInAlreadyValidatedError,
    );
  });

  it("should not be able to validate a check-in that does not exist", async () => {
    await expect(sut.execute({ checkInId: "unknown" })).rejects.toBeInstanceOf(
      ResourceNotFoundError,
    );
  });
});
