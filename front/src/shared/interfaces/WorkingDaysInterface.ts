export interface WorkingDaysInterface {
  monday: { startHours: string; endHours: string } | null;
  tuesday: { startHours: string; endHours: string } | null;
  wednesday: { startHours: string; endHours: string } | null;
  thursday: { startHours: string; endHours: string } | null;
  friday: { startHours: string; endHours: string } | null;
  saturday: { startHours: string; endHours: string } | null;
  sunday: { startHours: string; endHours: string } | null;
}
