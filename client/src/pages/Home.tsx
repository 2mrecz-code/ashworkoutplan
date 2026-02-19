import { useEffect, useRef, useState } from 'react';

interface Exercise {
  name: string;
  reps: string;
}

interface ExerciseArea {
  [key: string]: Exercise[];
}

interface Session {
  session: number;
  quote: string;
  exercises: ExerciseArea;
}

interface Week {
  week: number;
  sessions: Session[];
}

interface Phase {
  id: string;
  name: string;
  weeks: Week[];
}

const workoutData: Phase[] = [
  {
    id: 'pre-conditioning',
    name: 'Pre-Conditioning',
    weeks: [
      {
        week: 1,
        sessions: [
          {
            session: 1,
            quote: "LET'S GO!",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: '90-90 Stretch', reps: '' },
                { name: 'Glute Bridges', reps: '12 x 2' },
                { name: 'Bird Dog', reps: '12 x 2' },
              ],
              'Lower': [
                { name: 'Reverse Lunges', reps: '12 x 4' },
                { name: 'Goblet Squats', reps: '12 x 2' },
                { name: 'Bulgarian Split Squats', reps: '4 x 4' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '12 x 2' },
                { name: 'Chest Press', reps: '12 x 2' },
                { name: 'Resistance Band Row', reps: '12 x 2' },
                { name: 'Bent-over Rows', reps: '12 x 2' },
              ],
              'Core': [
                { name: 'Crunches', reps: '1 Min' },
                { name: 'Side-Plank', reps: '1 Min' },
              ],
              'Knee Conditioning': [],
            },
          },
          {
            session: 2,
            quote: "YOU SHOWED UP. THAT'S ALREADY A WIN.",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: '90-90 Stretch', reps: '' },
                { name: 'Glute Bridges', reps: '12 x 2' },
                { name: 'Mini Band Lateral Walk', reps: '' },
              ],
              'Lower': [
                { name: 'Reverse Lunges', reps: '10 x 4' },
                { name: 'Goblet Squats', reps: '12 x 2' },
                { name: 'Bulgarian Split Squats', reps: '6 x 4' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '12 x 2' },
                { name: 'Chest Press', reps: '12 x 2' },
                { name: 'Bent-over Rows', reps: '12 x 2' },
              ],
              'Core': [
                { name: 'Crunches', reps: '1 Min' },
                { name: 'Side-Plank', reps: '1 Min' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
      {
        week: 2,
        sessions: [
          {
            session: 1,
            quote: 'STRONG TODAY, SORE TOMORROW. WORTH IT.',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: '90-90 Stretch', reps: '' },
                { name: 'Glute Bridges', reps: '12 x 2' },
              ],
              'Lower': [
                { name: 'Reverse Lunges', reps: '8 x 4' },
                { name: 'Goblet Squats', reps: '12 x 2' },
                { name: 'Bulgarian Split Squats', reps: '8 x 4' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '12 x 2' },
                { name: 'Chest Press', reps: '12 x 2' },
                { name: 'Bent-over Rows', reps: '12 x 2' },
              ],
              'Core': [
                { name: 'Crunches', reps: '1 Min' },
                { name: 'Side-Plank', reps: '1 Min' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
          {
            session: 2,
            quote: 'PROGRESS IS HAPPENING… EVEN IF TODAY FEELS MESSY.',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: '90-90 Stretch', reps: '' },
                { name: 'Mini Band Lateral Walk', reps: '' },
              ],
              'Lower': [
                { name: 'Deep Lunges', reps: '4 x 4' },
                { name: 'Goblet Squats', reps: '12 x 2' },
                { name: 'Bulgarian Split Squats', reps: '10 x 4' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '12 x 2' },
                { name: 'Chest Press', reps: '12 x 2' },
                { name: 'Bent-over Row', reps: '12 x 2' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 2' },
              ],
              'Knee Conditioning': [
                { name: 'Sgl Leg Squat Hold', reps: '45 secs' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'conditioning',
    name: 'Conditioning',
    weeks: [
      {
        week: 3,
        sessions: [
          {
            session: 1,
            quote: "YOU'RE DOING MORE THAN YOU THINK.",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: 'Mini Band Lateral Walk', reps: '' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '2 x 10' },
                { name: 'Bulgarian Split Squats', reps: '3 x 12' },
                { name: 'Deep Lunges', reps: '3 x 12' },
              ],
              'Upper': [
                { name: 'Bent-over Rows', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 2' },
              ],
              'Knee Conditioning': [
              ],
            },
          },
          {
            session: 2,
            quote: 'THE HARDEST PART WAS WALKING IN.',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: 'Mini Band Lateral Walk', reps: '' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '2 x 10' },
                { name: 'Bulgarian Split Squats', reps: '3 x 12' },
                { name: 'Deep Lunges', reps: '3 x 12' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Bent-over Rows', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 2' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
      {
        week: 4,
        sessions: [
          {
            session: 1,
            quote: 'FUTURE YOU WILL THANK YOU FOR THIS.',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: 'Mini Band Lateral Walk', reps: '' },
              ],
              'Lower': [
                { name: 'Bulgarian Split Squats', reps: '3 x 12' },
                { name: 'Deep Lunges', reps: '3 x 12' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Bent-over Rows', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Rotation', reps: '12 x 2' },
              ],
              'Knee Conditioning': [
              ],
            },
          },
          {
            session: 2,
            quote: "KEEP GOING — IT'S ADDING UP.",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: 'Mini Band Lateral Walk', reps: '' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '2 x 10' },
                { name: 'Bulgarian Split Squats', reps: '3 x 12' },
                { name: 'Deep Lunges', reps: '3 x 12' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Chest Press', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 2' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hypertrophy',
    name: 'Hypertrophy',
    weeks: [
      {
        week: 5,
        sessions: [
          {
            session: 1,
            quote: 'WHAT YOU PRACTICE BECOMES EASIER.',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '3 x 10' },
                { name: 'Bulgarian Split Squats', reps: '4 x 12' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Chest Press', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
              'Knee Conditioning': [
              ],
            },
          },
          {
            session: 2,
            quote: 'EFFORT COMPOUNDS — IN TRAINING AND IN LIFE.',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '4 x 10' },
                { name: 'Deep Lunges', reps: '3 x 12' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '3 x 10' },
                { name: 'Resistance Band Rows', reps: '3 x 10' },
                { name: 'Overhead Press', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
      {
        week: 6,
        sessions: [
          {
            session: 1,
            quote: "YOU'RE ALLOWED TO GO AT YOUR PACE.",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '4 x 10' },
                { name: 'RDLs (lower intensity)', reps: '3 x 10' },
                { name: 'Bulgarian Split Squats', reps: '4 x 12' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Bent-over Rows', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
            },
          },
          {
            session: 2,
            quote: 'CONSISTENCY IS POWERFUL.',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '4 x 10' },
                { name: 'Front Squats', reps: '3 x 10' },
                { name: 'Deep Lunges', reps: '3 x 12' },
                { name: 'Hip Thrusts', reps: '3 x 12' },
              ],
              'Upper': [],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
      {
        week: 7,
        sessions: [
          {
            session: 1,
            quote: "VANISHA...YOU'RE SMASHING IT",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '4 x 10' },
                { name: 'RDLs (lower intensity)', reps: '3 x 10' },
                { name: 'Bulgarian Split Squats', reps: '4 x 12' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Bent-over Rows', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
            },
          },
          {
            session: 2,
            quote: 'You got this Vanishaben!',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '4 x 10' },
                { name: 'Front Squats', reps: '3 x 10' },
                { name: 'Deep Lunges', reps: '3 x 12' },
                { name: 'Hip Thrusts', reps: '3 x 12' },
              ],
              'Upper': [],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
      {
        week: 8,
        sessions: [
          {
            session: 1,
            quote: "VANISHA...REFLECT, ENJOY, APPRECIATE YOUR HARWORK",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Leg Press', reps: '2 x 8' },
                { name: 'Deep Lunges', reps: '2 x 6' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '2 x 8' },
                { name: 'Resistance Band Rows', reps: '2 x 8' },
              ],
              'Core': [
                { name: 'Yoga Class', reps: '' },
              ],
            },
          },
          {
            session: 2,
            quote: "VANISHA...YOU'VE COME A LONG WAY, NEXT WEEK WE PUSH HARD",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Deep Lunges', reps: '2 x 8' },
                { name: 'Calf Raises', reps: '2 x 8' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '2 x 8' },
                { name: 'Bent-over Rows', reps: '2 x 8' },
              ],
              'Core': [
                { name: 'Light Swim & Sauna', reps: '' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'lower-strength-upper-hypertrophy',
    name: 'Lower Strength | Upper Hypertrophy',
    weeks: [
      {
        week: 9,
        sessions: [
          {
            session: 1,
            quote: 'ITS GO TIME! PUSH PUSH PUSH',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '5 x 5' },
                { name: 'RDLs (lower intensity)', reps: '5 x 5' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '3 x 10' },
                { name: 'Bent-over Rows', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '6 x 4' },
              ],
            },
          },
          {
            session: 2,
            quote: 'THIS IS THE TIME TO SHINE, EVERYTHING YOU GOT',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '5 x 5' },
                { name: 'Goblet Squats (lower intensity)', reps: '5 x 5' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Seated Resistance Band Row', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '6 x 4' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '6 x 3' },
              ],
            },
          },
        ],
      },
      {
        week: 10,
        sessions: [
          {
            session: 1,
            quote: 'WE BUILT DIFFERENT! TEAM VANISHA LET\'S GO!',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '5 x 5' },
                { name: 'RDLs (lower intensity)', reps: '5 x 5' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '3 x 10' },
                { name: 'Bent-over Rows', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Rotation', reps: '6 x 4' },
              ],
            },
          },
          {
            session: 2,
            quote: 'ALMOST THERE!',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '5 x 5' },
                { name: 'Goblet Squats (lower intensity)', reps: '5 x 5' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Seated Resistance Band Row', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '6 x 4' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '6 x 3' },
              ],
            },
          },
        ],
      },
      {
        week: 11,
        sessions: [
          {
            session: 1,
            quote: 'YOU GOT THIS VANISHA. YOU OWN THAT BAR!',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
                { name: 'Mini Band Lateral Walk', reps: '' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '5 x 5' },
                { name: 'RDLs (lower intensity)', reps: '5 x 5' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '3 x 10' },
                { name: 'Bent-over Rows', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '6 x 4' },
              ],
            },
          },
          {
            session: 2,
            quote: 'ONE LAST PUSH',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '5 x 5' },
                { name: 'Goblet Squats (lower intensity)', reps: '5 x 5' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '3 x 10' },
                { name: 'Seated Resistance Band Row', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '6 x 4' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '6 x 3' },
              ],
            },
          },
        ],
      },
      {
        week: 12,
        sessions: [
          {
            session: 1,
            quote: 'CHILL TIME. ENJOY YOUR DELOAD WEEK',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Leg Press', reps: '2 x 5' },
                { name: 'Deep Lunges', reps: '2 x 5' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '2 x 8' },
                { name: 'Resistance Band Rows', reps: '2 x 8' },
              ],
              'Core': [
                { name: 'Yoga Class', reps: '' },
              ],
            },
          },
          {
            session: 2,
            quote: "REFLECT ON THIS MONTH, HOW FAR YOU'VE COME. YOU'RE STRONG",
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Deep Lunges', reps: '2 x 5' },
                { name: 'Calf Raises', reps: '2 x 5' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '2 x 8' },
                { name: 'Bent-over Rows', reps: '2 x 8' },
              ],
              'Core': [
                { name: 'Light Swim & Sauna', reps: '' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'upper-strength-lower-hypertrophy',
    name: 'Upper Strength | Lower Hypertrophy',
    weeks: [
      {
        week: 13,
        sessions: [
          {
            session: 1,
            quote: 'FOCUS, DON\'T GIVE UP!',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '5 x 4' },
                { name: 'Bent-over Rows', reps: '5 x 4' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '3 x 10' },
                { name: 'RDLs', reps: '3 x 10' },
                { name: 'Bulgarian Split Squats', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
            },
          },
          {
            session: 2,
            quote: 'YOUR CONSISTENCY IS IMPRESSIVE',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '5 x 4' },
                { name: 'Resistance Band Rows', reps: '5 x 4' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '3 x 10' },
                { name: 'Deep Lunges', reps: '3 x 10' },
                { name: 'Hip Thrusts', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
      {
        week: 14,
        sessions: [
          {
            session: 1,
            quote: 'THE SUN IS COMING OUT, THE WEATHER IS GETTING HOTTER. VANISHA IS SMASHING IT AND GOING TO BE READY',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '5 x 4' },
                { name: 'Bent-over Rows', reps: '5 x 4' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '3 x 10' },
                { name: 'RDLs', reps: '3 x 10' },
                { name: 'Bulgarian Split Squats', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Rotation', reps: '12 x 3' },
              ],
            },
          },
          {
            session: 2,
            quote: 'YOU\'RE IN YOUR PHYSICAL PRIME',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '5 x 4' },
                { name: 'Resistance Band Rows', reps: '5 x 4' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '3 x 10' },
                { name: 'Front Squats', reps: '3 x 10' },
                { name: 'Deep Lunges', reps: '3 x 10' },
                { name: 'Hip Thrusts', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
      {
        week: 15,
        sessions: [
          {
            session: 1,
            quote: 'VERY PROUD OF YOU',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '5 x 4' },
                { name: 'Bent-over Rows', reps: '5 x 4' },
              ],
              'Lower': [
                { name: 'Goblet Squats', reps: '3 x 10' },
                { name: 'RDLs', reps: '3 x 10' },
                { name: 'Bulgarian Split Squats', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
            },
          },
          {
            session: 2,
            quote: 'ALMOST TIME TO PARTY!!!!!!!!',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '5 x 4' },
                { name: 'Resistance Band Rows', reps: '5 x 4' },
              ],
              'Lower': [
                { name: 'RDLs', reps: '3 x 10' },
                { name: 'Front Squats', reps: '3 x 10' },
                { name: 'Deep Lunges', reps: '3 x 10' },
                { name: 'Hip Thrusts', reps: '3 x 10' },
              ],
              'Core': [
                { name: 'Resistance Band Crunches', reps: '12 x 3' },
              ],
              'Knee Conditioning': [
                { name: 'Tibialis Raises', reps: '12 x 2' },
              ],
            },
          },
        ],
      },
      {
        week: 16,
        sessions: [
          {
            session: 1,
            quote: 'CHILL TIME. ENJOY YOUR DELOAD WEEK',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Leg Press', reps: '2 x 5' },
                { name: 'Deep Lunges', reps: '2 x 5' },
              ],
              'Upper': [
                { name: 'Chest Press', reps: '2 x 8' },
                { name: 'Resistance Band Rows', reps: '2 x 8' },
              ],
              'Core': [
                { name: 'Yoga Class', reps: '' },
              ],
            },
          },
          {
            session: 2,
            quote: 'REFLECT ON THIS MONTH, HOW FAR YOU\'VE COME. YOU\'RE STRONG',
            exercises: {
              'Warm Up': [
                { name: 'Warm Up Track', reps: '5 mins' },
              ],
              'Lower': [
                { name: 'Deep Lunges', reps: '2 x 5' },
                { name: 'Calf Raises', reps: '2 x 5' },
              ],
              'Upper': [
                { name: 'Overhead Press', reps: '2 x 8' },
                { name: 'Bent-over Rows', reps: '2 x 8' },
              ],
              'Core': [
                { name: 'Light Swim & Sauna', reps: '' },
              ],
            },
          },
        ],
      }
    ],
  },
];

export default function Home() {
  const [activePhase, setActivePhase] = useState<string>('pre-conditioning');
  const [isScrolled, setIsScrolled] = useState(false);
  const phaseRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const scrollToPhase = (phaseId: string) => {
    setActivePhase(phaseId);
    const element = phaseRefs.current[phaseId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      for (const phase of workoutData) {
        const element = phaseRefs.current[phase.id];
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActivePhase(phase.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Header */}
      <header className={`sticky top-0 z-50 bg-card border-b border-border transition-all duration-300 ${isScrolled ? 'py-2 md:py-3' : 'py-8 mb-8'}`}>
        <div className="container">
          <h1 className={`phase-header transition-all duration-300 ${isScrolled ? 'text-xl md:text-2xl' : 'text-4xl md:text-5xl'}`}>VANISHA'S WORKOUT PLAN</h1>
          {!isScrolled && <p className="text-muted-foreground text-lg mt-2">16-Week Progressive Training Program</p>}
        </div>
      </header>



      {/* Main Content */}
      <main className="container pb-16">
        {workoutData.map((phase) => (
          <section
            key={phase.id}
            ref={(el: HTMLElement | null) => {
              if (el) phaseRefs.current[phase.id] = el as HTMLDivElement;
            }}
            className="mb-12"
          >
            <div className="phase-badge">{phase.name}</div>
            <h2 className="phase-header">{phase.name}</h2>

            {phase.weeks.map((week) => (
              <div key={`week-${week.week}`} className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">Week {week.week}</h3>

                {week.sessions.map((session) => (
                  <div key={`session-${session.session}`} className="mb-6">
                    <div className="section-header">Session {session.session}</div>

                    {/* Exercises by Area */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {Object.entries(session.exercises).map(([area, exercises]) => (
                        exercises.length > 0 && (
                          <div key={area} className="exercise-card">
                            <h4 className="font-bold text-accent mb-3 text-lg">{area}</h4>
                            <div className="space-y-1">
                              {exercises.map((exercise, idx) => (
                                <div key={idx} className="exercise-row">
                                  <span className="exercise-name">{exercise.name}</span>
                                  {exercise.reps && <span className="exercise-reps">{exercise.reps}</span>}
                                </div>
                              ))}
                            </div>
                          </div>
                        )
                      ))}
                    </div>

                    {/* Motivational Quote */}
                    <div className="motivational-quote">{session.quote}</div>
                  </div>
                ))}
              </div>
            ))}
          </section>
        ))}

        {/* Goals Section */}
        <section className="mt-16 pt-12 border-t border-border">
          <h2 className="phase-header mb-8">Your Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="exercise-card">
              <h3 className="font-bold text-accent text-xl mb-2">Ricki's Wedding</h3>
              <p className="text-foreground">Look and feel your absolute best for this special celebration.</p>
            </div>
            <div className="exercise-card">
              <h3 className="font-bold text-accent text-xl mb-2">Canada August 2026</h3>
              <p className="text-foreground">Build strength and confidence for your summer adventure.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
