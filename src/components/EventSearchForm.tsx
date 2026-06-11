type EventSearchFormProps = {
  description: string;
  isLoading: boolean;
  onDescriptionChange: (value: string) => void;
  onSubmit: () => void;
};

export function EventSearchForm({
  description,
  isLoading,
  onDescriptionChange,
  onSubmit,
}: EventSearchFormProps) {
  return (
    <form
      className="rounded-[2rem] border border-white/70 bg-white/90 p-4 shadow-xl shadow-slate-200/60 backdrop-blur md:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label
        htmlFor="event-description"
        className="text-sm font-semibold text-slate-700"
      >
        Describe your corporate offsite
      </label>
      <div className="mt-3 flex flex-col gap-3 lg:flex-row">
        <textarea
          id="event-description"
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
          placeholder="A 10-person leadership retreat in the mountains for 3 days with a $4k budget"
          className="min-h-28 flex-1 resize-none rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-base leading-7 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
        />
        <button
          type="submit"
          disabled={isLoading || description.trim().length < 12}
          className="rounded-3xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none lg:w-56"
        >
          {isLoading ? "Planning..." : "Generate Proposal"}
        </button>
      </div>
    </form>
  );
}
