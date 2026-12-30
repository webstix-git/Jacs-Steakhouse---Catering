import { BuffetIllu as BuffetArt, CateringIllu as CateringArt, ContactIllu, DiningIllu } from './LineIllu';

export function PlateIllu() {
  return <CateringArt className="bw-illu" />;
}

export function BuffetIllu() {
  return <BuffetArt className="bw-illu" />;
}

export function CalendarIllu() {
  return <CateringArt className="bw-illu" />;
}

export function PhoneIllu() {
  return <ContactIllu className="bw-illu phone-illu" />;
}

export function TrayIllu() {
  return <CateringArt className="bw-illu" />;
}

export function DiningPlateIllu() {
  return <DiningIllu className="bw-illu" />;
}
