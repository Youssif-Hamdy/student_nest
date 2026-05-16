import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'CorrectIndexMatchesOptions', async: false })
export class CorrectIndexMatchesOptionsConstraint implements ValidatorConstraintInterface {
  validate(correctIndex: unknown, args: ValidationArguments): boolean {
    if (typeof correctIndex !== 'number' || !Number.isInteger(correctIndex)) {
      return false;
    }

    const dto = args.object as { options?: unknown };
    const opts = dto.options;

    if (!Array.isArray(opts)) return false;
    if (opts.length < 2 || opts.length > 6) return false;

    return correctIndex >= 0 && correctIndex < opts.length;
  }

  defaultMessage(): string {
    return 'correctIndex must reference a valid option index';
  }
}
