import { Link } from 'react-router-dom';

const plans = [
  { name: 'Starter', price: 'Free', note: 'Try a number and the inbox.' },
  { name: 'Team', price: '$49', note: 'Campaigns, templates, shared desk.' },
  { name: 'Scale', price: 'Talk', note: 'Volume, extra numbers, support.' },
];

function Pricing() {
  return (
    <section id="pricing" className="pricing-scene">
      <h2>Pricing</h2>
      <p className="lede">Simple seats. Credits when you send.</p>
      <div className="price-grid">
        {plans.map((p) => (
          <article className="price-card" key={p.name}>
            <h3>{p.name}</h3>
            <p className="price-amt">{p.price}</p>
            <p>{p.note}</p>
            <Link to="/signup" className="btn-primary">
              Create account
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Pricing;