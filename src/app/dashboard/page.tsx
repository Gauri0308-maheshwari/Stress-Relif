import BreathingExercise from '@/components/BreathingExercise';
import MoodTracker from '@/components/MoodTracker';
import AmbientPlayer from '@/components/AmbientPlayer';

export const metadata = {
  title: 'Dashboard | Stress Relief App',
};

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
      <div className="md:col-span-2">
        <BreathingExercise />
      </div>
      <div>
        <MoodTracker />
      </div>
      <div>
        <AmbientPlayer />
      </div>
    </div>
  );
}
