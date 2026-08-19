import ProfileSettingsForm from './components/ProfileSettingsForm.jsx';

const demoProfile = {
  fullName: 'Jane Doe',
  username: 'janedoe',
  email: 'jane@example.com',
  phone: '',
  bio: 'Product designer building thoughtful interfaces.',
  location: 'San Francisco, CA',
  website: 'https://janedoe.dev',
};

function saveProfile(values) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      console.log('Saved profile:', values);
      resolve(values);
    }, 800);
  });
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <ProfileSettingsForm initialValues={demoProfile} onSave={saveProfile} />
    </div>
  );
}
