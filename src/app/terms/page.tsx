import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Conditions d\'utilisation',
  description: 'Conditions générales d\'utilisation de la plateforme REDGO Sahel.',
}

export default function TermsPage() {
  return (
    <div className="pt-20 pb-16">
      {/* Hero */}
      <section className="py-12 lg:py-16 bg-[var(--secondary-bg)] border-b border-[var(--border-color)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Légal
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Conditions d&apos;utilisation
          </h1>
          <p className="mt-3 text-[var(--foreground-secondary)]">
            Dernière mise à jour : Novembre 2026 · Version : 1.0
          </p>
          <div className="mt-4 p-4 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-xl text-sm text-[var(--foreground-secondary)]">
            ⚠️ Les éléments marqués <strong className="text-[#F59E0B]">« À CONFIRMER »</strong> nécessitent 
            validation juridique avant publication définitive.
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 prose-custom">

        <h2>1. Présentation du service</h2>
        <p>
          REDGO Sahel est une plateforme locale de livraison et de mobilité opérant dans la région 
          de M&apos;Saken et Messaadine, Tunisie. Elle propose les services suivants :
        </p>
        <ul>
          <li><strong>REDGO Food</strong> : livraison de repas depuis des restaurants partenaires</li>
          <li><strong>Courses REDGO</strong> : livraison de produits du quotidien</li>
          <li><strong>REDGO Mobility</strong> : scooter taxi et livraison de colis</li>
        </ul>
        <p>
          Opérateur : REDGO Sahel — [À CONFIRMER : raison sociale et coordonnées légales complètes]
        </p>

        <h2>2. Acceptation des conditions</h2>
        <p>
          En téléchargeant l&apos;application REDGO, en créant un compte ou en utilisant nos services, 
          vous acceptez d&apos;être lié par les présentes conditions d&apos;utilisation. 
          Si vous n&apos;acceptez pas ces conditions, veuillez ne pas utiliser la plateforme.
        </p>

        <h2>3. Éligibilité</h2>
        <ul>
          <li>Vous devez être âgé d&apos;au moins 18 ans pour utiliser REDGO</li>
          <li>Vous devez disposer d&apos;un numéro de téléphone valide</li>
          <li>Le service est actuellement disponible uniquement à M&apos;Saken et Messaadine</li>
        </ul>

        <h2>4. Commandes et réservations</h2>

        <h3>4.1 Passation de commande</h3>
        <p>
          Toute commande passée via l&apos;application constitue une proposition ferme d&apos;achat.
          La commande est confirmée lorsque le livreur ou le commerce partenaire l&apos;accepte.
        </p>

        <h3>4.2 Responsabilité des produits</h3>
        <p>
          REDGO agit en tant qu&apos;intermédiaire entre le client et les restaurants ou commerces partenaires.
          REDGO n&apos;est pas responsable de la qualité intrinsèque des produits fournis par les partenaires.
          [À CONFIRMER : étendue exacte de la responsabilité]
        </p>

        <h3>4.3 Disponibilité</h3>
        <p>
          Les services REDGO sont disponibles selon les horaires et zones couvertes, susceptibles 
          de varier. REDGO se réserve le droit de modifier les zones et horaires de service.
        </p>

        <h2>5. Tarification</h2>

        <h3>5.1 REDGO Food</h3>
        <p>
          Les prix des produits sont définis par les restaurants partenaires. Des frais de livraison 
          peuvent s&apos;appliquer selon les conditions de chaque partenaire. [À CONFIRMER : détail de la tarification]
        </p>

        <h3>5.2 Courses REDGO</h3>
        <p>
          Les frais de livraison pour le service Courses REDGO sont de <strong>2.500 DT</strong>, 
          hors prix des produits commandés. Ce tarif est susceptible d&apos;être modifié.
        </p>

        <h3>5.3 REDGO Mobility</h3>
        <p>
          Le tarif du scooter taxi et de la livraison de colis est calculé en fonction de la distance 
          entre le point de départ et la destination. Le montant est affiché avant confirmation.
          [À CONFIRMER : grille tarifaire complète]
        </p>

        <h2>6. Paiement</h2>
        <p>
          Le paiement s&apos;effectue actuellement exclusivement en espèces à la livraison, 
          ou par validation QR code présenté par le livreur. Aucun paiement en ligne n&apos;est 
          collecté directement par REDGO à ce stade. [À CONFIRMER : évolution des modes de paiement]
        </p>

        <h2>7. Annulation</h2>
        <ul>
          <li>Une commande peut être annulée avant qu&apos;elle soit prise en charge par un livreur</li>
          <li>Une fois prise en charge, l&apos;annulation est soumise aux conditions propres au service</li>
          <li>Pour le scooter taxi, l&apos;annulation est possible avant l&apos;arrivée du chauffeur au point de départ [À CONFIRMER : délai exact]</li>
          <li>Des frais d&apos;annulation peuvent s&apos;appliquer dans certains cas [À CONFIRMER]</li>
        </ul>

        <h2>8. Responsabilités</h2>

        <h3>8.1 Responsabilité de REDGO</h3>
        <p>
          REDGO s&apos;engage à faire ses meilleurs efforts pour fournir le service. REDGO ne peut être 
          tenu responsable des retards causés par des conditions extérieures (météo, trafic, force majeure).
          [À CONFIRMER : étendue et limitations de responsabilité]
        </p>

        <h3>8.2 Responsabilité du client</h3>
        <ul>
          <li>Fournir une adresse de livraison correcte et accessible</li>
          <li>Être joignable lors de la livraison</li>
          <li>Payer le montant convenu à la livraison</li>
          <li>Ne pas utiliser la plateforme à des fins frauduleuses</li>
        </ul>

        <h2>9. Propriété intellectuelle</h2>
        <p>
          Tous les droits de propriété intellectuelle relatifs à la plateforme REDGO (application, 
          site web, logo, marque) sont la propriété exclusive de REDGO Sahel ou de ses partenaires. 
          Toute reproduction non autorisée est interdite.
        </p>

        <h2>10. Modifications des conditions</h2>
        <p>
          REDGO se réserve le droit de modifier les présentes conditions à tout moment. 
          Les utilisateurs seront informés des modifications substantielles.
        </p>

        <h2>11. Droit applicable</h2>
        <p>
          Les présentes conditions sont régies par le droit tunisien. 
          [À CONFIRMER : juridiction compétente en cas de litige]
        </p>

        <h2>12. Contact</h2>
        <ul>
          <li>Email : <a href="mailto:support@redgo.tn">support@redgo.tn</a></li>
          <li>Téléphone : <a href="tel:+21650443951">+216 50 443 951</a></li>
          <li>Zone : M&apos;Saken &amp; Messaadine, Tunisie</li>
        </ul>
      </div>
    </div>
  )
}
