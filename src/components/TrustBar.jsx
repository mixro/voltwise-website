import { ChecklistIcon, PowerDataIcon, ShieldIcon } from './Icons.jsx';

const items = [
  { Icon: ShieldIcon, title: 'Safety first', text: 'Every job planned and checked for safety' },
  { Icon: ChecklistIcon, title: 'Tested and documented', text: 'Test records and reports with every job' },
  { Icon: PowerDataIcon, title: 'One accountable team', text: 'Electrical and ICT work planned together' },
];

export default function TrustBar() {
  return (
    <section className="trust" aria-label="Why clients trust VOLTWISE">
      <div className="wrap trust-grid">
        {items.map(({ Icon, title, text }) => (
          <div key={title} className="trust-item">
            <span className="trust-icon">
              <Icon width={22} height={22} />
            </span>
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
