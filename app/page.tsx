import ResumeBuilder from './components/ResumeBuilder';
import { ResumeProvider } from './context/ResumeContext';

export default function Page() {
  return (
    <ResumeProvider>
      <ResumeBuilder />
    </ResumeProvider>
  );
}
