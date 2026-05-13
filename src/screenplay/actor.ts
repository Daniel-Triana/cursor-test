import type { Ability } from './ability';
import type { Question } from './question';
import type { Task } from './task';

export class Actor {
  private readonly abilities = new Map<string, Ability>();

  private constructor(readonly name: string) {}

  static named(name: string): Actor {
    return new Actor(name);
  }

  whoCan(...abilities: Ability[]): this {
    for (const ability of abilities) {
      this.abilities.set(ability.constructor.name, ability);
    }
    return this;
  }

  abilityTo<T extends Ability>(ctor: new (...args: never[]) => T): T {
    const ability = this.abilities.get(ctor.name);
    if (!ability || !(ability instanceof ctor)) {
      throw new Error(`Actor "${this.name}" is missing ability ${ctor.name}`);
    }
    return ability;
  }

  async attemptsTo(...tasks: Task[]): Promise<void> {
    for (const task of tasks) {
      await task.performAs(this);
    }
  }

  async asks<T>(question: Question<T>): Promise<T> {
    return question.answeredBy(this);
  }
}
