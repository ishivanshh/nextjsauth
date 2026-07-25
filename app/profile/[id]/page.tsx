interface UserProfileProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function UserProfile({
  params,
}: UserProfileProps) {
  const { id } = await params;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">User Profile</h1>
      <p className="text-lg bg-amber-700">
        Welcome to your profile, user with ID: {id}
      </p>
    </div>
  );
}