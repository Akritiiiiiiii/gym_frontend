import Button from '../ui/Button';

export default function TrainerCard({ trainer, showAction = false }) {
  return (
    <article className="bg-surface border border-outline rounded-sm flex flex-col justify-between h-full">
      <div>
        <div className="w-full h-80 md:h-96 bg-charcoal overflow-hidden">
          <img
            src={trainer.photoUrl}
            alt={trainer.name}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
          <div>
            <h3 className="font-headline text-headline-md text-on-surface">
              {trainer.name}
            </h3>
            <p className="font-label text-label-md uppercase text-on-surface-variant mt-gutter-xs">
              {trainer.role}
            </p>
          </div>

          {trainer.specializations?.length > 0 && (
            <div className="flex flex-wrap gap-gutter-xs">
              {trainer.specializations.map((spec) => (
                <span
                  key={spec}
                  className="px-gutter-sm py-gutter-xs bg-surface-container border border-outline rounded-xs font-label text-label-md text-on-surface"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}

          <p className="font-body text-body-sm font-semibold text-on-surface">
            {trainer.experienceLabel}
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {trainer.bio}
          </p>
        </div>
      </div>

      {showAction && (
        <div className="px-gutter-lg md:px-gutter-xl pb-gutter-lg md:pb-gutter-xl">
          <Button to="/membership" variant="secondary" className="w-full">
            Explore Membership
          </Button>
        </div>
      )}
    </article>
  );
}
