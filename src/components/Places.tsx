const places = [
  {
    title: 'Porte-à-porte',
    text: 'Nous allons chez les habitants, quartier par quartier, et prenons le temps d’expliquer.',
    art: 'M10 86h76M26 86V14h44v72M34 86V22h28v64M56 55v4',
  },
  {
    title: 'Événements',
    text: 'Nous tenons votre stand sur les marchés, les fêtes et les salons, là où le public vient déjà à vous.',
    art: 'M10 86h76M18 86V42M78 86V42M10 34L22 14h52l12 20zM10 34q0 9 9.500 9t9.500-9q0 9 9.500 9t9.500-9q0 9 9.500 9t9.500-9q0 9 9.500 9t9.500-9M18 62h60M26 62v24M70 62v24',
  },
  {
    title: 'Rue',
    text: 'Nous engageons la conversation dans les lieux de passage, avec le sourire et sans insister.',
    art: 'M10 86h76M24 86V30M16 30h16l-3-14H19zM18 86v-6h12v6M44 86V40h36v46M44 52h36M52 86V64h10v22M68 62h6v8h-6z',
  },
];

export default function Places() {
  return (
    <section className="band places">
      <div className="wrap">
        <h2>Nous rencontrons votre public là où il est</h2>
        <ul>
          {places.map((p) => (
            <li key={p.title}>
              <svg viewBox="0 0 96 96" aria-hidden="true"><path d={p.art} /></svg>
              <h3>{p.title}</h3><p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
