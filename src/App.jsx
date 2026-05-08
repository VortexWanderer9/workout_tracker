import React, { useEffect, useMemo, useState } from 'react';
import './App.css'

const IconWrapper = ({ children, className = '' }) => (
  <div
    className={`flex items-center justify-center ${className}`}
  >
    {children}
  </div>
);

const DumbbellIcon = ({ className = '' }) => (
  <IconWrapper className={className}>🏋️</IconWrapper>
);

const FlameIcon = ({ className = '' }) => (
  <IconWrapper className={className}>🔥</IconWrapper>
);

const TrophyIcon = ({ className = '' }) => (
  <IconWrapper className={className}>🏆</IconWrapper>
);

const CalendarIcon = ({ className = '' }) => (
  <IconWrapper className={className}>📅</IconWrapper>
);

const CheckIcon = ({ className = '' }) => (
  <IconWrapper className={className}>✅</IconWrapper>
);

const TargetIcon = ({ className = '' }) => (
  <IconWrapper className={className}>🎯</IconWrapper>
);

const TrendIcon = ({ className = '' }) => (
  <IconWrapper className={className}>📈</IconWrapper>
);

const ResetIcon = ({ className = '' }) => (
  <IconWrapper className={className}>🔄</IconWrapper>
);

const workoutPlan = {
  Monday: {
    focus: 'Chest + Triceps',
    exercises: [
      'Bench Press – 4 x 10',
      'Incline Dumbbell Press – 4 x 12',
      'Cable Fly – 3 x 15',
      'Tricep Pushdown – 4 x 12',
      'Overhead Tricep Extension – 3 x 15',
    ],
  },
  Tuesday: {
    focus: 'Back + Biceps',
    exercises: [
      'Deadlift – 4 x 8',
      'Lat Pulldown – 4 x 12',
      'Barbell Row – 4 x 10',
      'Hammer Curl – 4 x 12',
      'Preacher Curl – 3 x 15',
    ],
  },
  Wednesday: {
    focus: 'Leg Day',
    exercises: [
      'Squats – 5 x 8',
      'Leg Press – 4 x 12',
      'Romanian Deadlift – 4 x 10',
      'Walking Lunges – 3 x 20',
      'Calf Raises – 5 x 20',
    ],
  },
  Thursday: {
    focus: 'Shoulders + Core',
    exercises: [
      'Military Press – 4 x 10',
      'Lateral Raises – 4 x 15',
      'Rear Delt Fly – 4 x 12',
      'Plank – 3 x 60 sec',
      'Cable Crunch – 4 x 20',
    ],
  },
  Friday: {
    focus: 'Full Body Strength',
    exercises: [
      'Pull Ups – 4 x 10',
      'Push Ups – 4 x 25',
      'Kettlebell Swings – 4 x 20',
      'Farmer Carry – 4 rounds',
      'Burpees – 3 x 20',
    ],
  },
  Saturday: {
    focus: 'Cardio + Mobility',
    exercises: [
      'Treadmill Run – 30 min',
      'Cycling – 20 min',
      'Stretch Routine – 25 min',
      'Battle Rope – 5 rounds',
      'Foam Rolling – 15 min',
    ],
  },
  Sunday: {
    focus: 'Recovery Day',
    exercises: [
      'Light Walk – 30 min',
      'Yoga Flow – 20 min',
      'Breathing Exercises',
      'Hydration Goal',
      'Meal Prep',
    ],
  },
};

const formatDate = (date) => {
  return date.toISOString().split('T')[0];
};

const getTodayName = () => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
  });
};

const calculateCurrentStreak = (completedDays) => {
  let streak = 0;
  const currentDate = new Date();

  while (true) {
    const dateString = formatDate(currentDate);

    if (completedDays[dateString]) {
      streak += 1;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

const resetIfMissedDay = (completedDays) => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const yesterdayString = formatDate(yesterday);
  const todayString = formatDate(new Date());

  if (
    Object.keys(completedDays).length > 0 &&
    !completedDays[yesterdayString] &&
    !completedDays[todayString]
  ) {
    return {};
  }

  return completedDays;
};

export default function App() {
  const today = formatDate(new Date());

  const [completedDays, setCompletedDays] = useState(() => {
    if (typeof window === 'undefined') {
      return {};
    }

    try {
      const saved = localStorage.getItem('gym-tracker-data');
      const parsed = saved ? JSON.parse(saved) : {};
      return resetIfMissedDay(parsed);
    } catch (error) {
      console.error('Failed to load gym tracker data:', error);
      return {};
    }
  });

  const [selectedDay, setSelectedDay] = useState(getTodayName());

  useEffect(() => {
    try {
      localStorage.setItem(
        'gym-tracker-data',
        JSON.stringify(completedDays)
      );
    } catch (error) {
      console.error('Failed to save gym tracker data:', error);
    }
  }, [completedDays]);

  const currentStreak = useMemo(() => {
    return calculateCurrentStreak(completedDays);
  }, [completedDays]);

  const totalCompleted = Object.keys(completedDays).length;

  const completionRate = useMemo(() => {
    return Math.min(Math.round((totalCompleted / 180) * 100), 100);
  }, [totalCompleted]);

  const markWorkoutComplete = () => {
    setCompletedDays((prev) => ({
      ...prev,
      [today]: !prev[today],
    }));
  };

  const calendarDays = useMemo(() => {
    const days = [];
    const current = new Date();

    for (let i = 179; i >= 0; i -= 1) {
      const date = new Date(current);
      date.setDate(current.getDate() - i);

      const dateString = formatDate(date);

      days.push({
        dateString,
        completed: completedDays[dateString],
      });
    }

    return days;
  }, [completedDays]);

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black flex items-center gap-3 tracking-tight">
              <DumbbellIcon className="text-4xl" />
              Daily Gym Tracker
            </h1>

            <p className="text-zinc-400 mt-2 text-lg">
              Stay disciplined. Build consistency. Never break the chain.
            </p>
          </div>

          <button
            onClick={markWorkoutComplete}
            className={`px-6 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center gap-3 ${
              completedDays[today]
                ? 'bg-green-500 hover:bg-green-400 text-black'
                : 'bg-white text-black hover:bg-zinc-200'
            }`}
          >
            <CheckIcon className="text-xl" />
            {completedDays[today]
              ? 'Workout Completed Today'
              : 'Mark Today as Complete'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          <StatCard
            title="Current Streak"
            value={currentStreak}
            icon={<FlameIcon className="text-4xl" />}
          />

          <StatCard
            title="Completion Rate"
            value={`${completionRate}%`}
            icon={<TrendIcon className="text-4xl" />}
          />

          <StatCard
            title="Workouts Done"
            value={totalCompleted}
            icon={<TrophyIcon className="text-4xl" />}
          />

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-zinc-400 text-sm">Today's Focus</p>
                <h2 className="text-xl font-bold mt-2">
                  {workoutPlan[getTodayName()].focus}
                </h2>
              </div>

              <TargetIcon className="text-4xl" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <CalendarIcon className="text-2xl" />
              <h2 className="text-2xl font-bold">Consistency Tracker</h2>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="grid grid-cols-18 gap-1 min-w-[760px]">
                {calendarDays.map((day) => (
                  <div
                    key={day.dateString}
                    title={`${day.dateString} - ${
                      day.completed ? 'Completed' : 'Missed'
                    }`}
                    className={`w-4 h-4 rounded-sm border border-zinc-800 transition-all duration-200 ${
                      day.completed
                        ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.7)]'
                        : 'bg-zinc-900'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-6 mt-6 text-sm text-zinc-400 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-zinc-900 border border-zinc-800 rounded-sm" />
                Missed
              </div>

              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-sm" />
                Completed
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Workout Split</h2>
              <ResetIcon className="text-2xl" />
            </div>

            <div className="space-y-3">
              {Object.keys(workoutPlan).map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${
                    selectedDay === day
                      ? 'bg-green-500 text-black border-green-500'
                      : 'bg-zinc-900 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  <div className="font-bold">{day}</div>

                  <div
                    className={`text-sm mt-1 ${
                      selectedDay === day
                        ? 'text-black/70'
                        : 'text-zinc-400'
                    }`}
                  >
                    {workoutPlan[day].focus}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-black">{selectedDay}</h2>

              <p className="text-green-500 text-lg mt-1 font-medium">
                {workoutPlan[selectedDay].focus}
              </p>
            </div>

            <div className="px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 font-semibold w-fit">
              Elite Training Plan
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {workoutPlan[selectedDay].exercises.map((exercise, index) => (
              <div
                key={`${exercise}-${index}`}
                className="bg-black border border-zinc-800 rounded-2xl p-5 hover:border-green-500/40 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 font-bold shrink-0">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg">{exercise}</h3>

                    <p className="text-zinc-400 mt-1 text-sm">
                      Focus on controlled movement and progressive overload.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-zinc-500 text-sm py-4">
          Discipline beats motivation. Missing one day resets your streak.
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-zinc-400 text-sm">{title}</p>
          <h2 className="text-4xl font-black mt-2">{value}</h2>
        </div>

        {icon}
      </div>
    </div>
  );
}
