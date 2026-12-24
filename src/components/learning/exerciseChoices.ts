export type ExerciseQuestion = [string, string, string, ...string[]];

// Keep the original A1 ordering; advanced lessons randomize once per attempt.
export function makeExerciseOptions(questions: readonly ExerciseQuestion[], id: string, randomize: boolean, random = Math.random): string[][] {
  return questions.map((q, i) => {
    if (!randomize) return (i + Number(id.slice(-2))) % 2 ? [q[2], q[1]] : [q[1], q[2]];
    const options = q.slice(1);
    for (let j = options.length - 1; j > 0; j--) {
      const k = Math.floor(random() * (j + 1));
      [options[j], options[k]] = [options[k], options[j]];
    }
    return options;
  });
}
