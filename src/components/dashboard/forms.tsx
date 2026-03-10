import {
addGoalProgress,
completeTask,
createGoal,
createTask,
} from "@/actions/dashboard";

export function CreateGoalForm() {
return (
<form action={createGoal} className="glass p-4 space-y-3">
<h3 className="font-semibold">New Goal</h3>
<input
name="title"
placeholder="Ex: 20 quality job applications"
className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm"
/>
<div className="grid grid-cols-2 gap-2">
<select
name="category"
className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm"
>
<option value="job">job</option>
<option value="skills">skills</option>
<option value="client">client</option>
<option value="personal">personal</option>
</select>
<input
name="targetValue"
type="number"
placeholder="target #"
className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm"
/>
</div>
<button className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-medium hover:bg-emerald-500">
Add Goal
</button>
</form>
);
}

export function CreateTaskForm() {
return (
<form action={createTask} className="glass p-4 space-y-3">
<h3 className="font-semibold">New Task</h3>
<input
name="title"
placeholder="Ex: Tailor resume for Ops Analyst role"
className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm"
/>
<div className="grid grid-cols-2 gap-2">
<select
name="area"
className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm"
>
<option value="jobs">jobs</option>
<option value="skills">skills</option>
<option value="clients">clients</option>
<option value="life">life</option>
</select>
<select
name="priority"
className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm"
>
<option value="low">low</option>
<option value="medium">medium</option>
<option value="high">high</option>
</select>
</div>
<button className="rounded-xl bg-blue-600 px-3 py-2 text-sm font-medium hover:bg-blue-500">
Add Task
</button>
</form>
);
}

export function GoalProgressForm({ id }: { id: string }) {
return (
<form action={addGoalProgress} className="flex items-center gap-2">
<input type="hidden" name="id" value={id} />
<input
type="number"
name="amount"
defaultValue={1}
className="w-20 rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-1 text-sm"
/>
<button className="rounded-lg bg-zinc-800 px-2 py-1 text-xs hover:bg-zinc-700">
+ Progress
</button>
</form>
);
}

export function CompleteTaskForm({ id }: { id: string }) {
return (
<form action={completeTask}>
<input type="hidden" name="id" value={id} />
<button className="rounded-lg bg-emerald-700 px-2 py-1 text-xs hover:bg-emerald-600">
Complete
</button>
</form>
);
}

