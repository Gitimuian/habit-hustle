import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import AddHabitForm from "@/components/AddHabitForm";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  // Middleware already protects this route, but this guards direct
  // server-side access too.
  if (!session) {
    return (
      <section className="section">
        <div className="container">
          <p>You need to be logged in to view this page.</p>
        </div>
      </section>
    );
  }

  const habits = await prisma.habit.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Your Dashboard</div>
        <h1 className="section-title">
          Welcome back{session.user.name ? `, ${session.user.name}` : ""}.
        </h1>
        <p className="section-subtitle">
          This data is saved to your account in the database — it'll still
          be here next time you log in.
        </p>

        <AddHabitForm />

        {habits.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>
            No habits saved yet. Add your first one above.
          </p>
        ) : (
          <div className="grid">
            {habits.map((habit) => (
              <div className="card" key={habit.id}>
                <h3>{habit.title}</h3>
                <p style={{ color: "var(--muted)", marginTop: "8px" }}>
                  Added {new Date(habit.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
