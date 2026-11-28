import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité de REDGO Sahel — Comment nous collectons, utilisons et protégeons vos données personnelles.',
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return (
    <div className="pt-20 pb-16">
      {/* Hero */}
      <section className="py-12 lg:py-16 bg-[var(--secondary-bg)] border-b border-[var(--border-color)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Légal
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Politique de Confidentialité
          </h1>
          <p className="mt-3 text-[var(--foreground-secondary)]">
            Dernière mise à jour : Novembre 2026 · Version : 1.0
          </p>
          <div className="mt-4 p-4 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-xl text-sm text-[var(--foreground-secondary)]">
            ⚠️ Certaines informations marquées <strong className="text-[#F59E0B]">« À CONFIRMER »</strong> nécessitent 
            validation par l&apos;équipe juridique de REDGO Sahel avant publication définitive.
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 prose-custom">
        <h2>1. Présentation et champ d&apos;application</h2>
        <p>
          La présente Politique de Confidentialité s&apos;applique à l&apos;application mobile et au site web 
          <strong> REDGO Sahel</strong> (ci-après «&nbsp;REDGO&nbsp;»), une plateforme locale de livraison et de 
          mobilité opérant à M&apos;Saken et Messaadine, Tunisie.
        </p>
        <p>
          Opérateur du service : <strong>REDGO Sahel</strong> — [À CONFIRMER : raison sociale, numéro d&apos;enregistrement 
          et adresse légale complète]
        </p>
        <p>
          En utilisant notre application ou notre site web, vous acceptez les pratiques décrites dans la présente politique.
        </p>

        <h2>2. Données personnelles collectées</h2>

        <h3>2.1 Données de compte et de contact</h3>
        <ul>
          <li>Nom et prénom</li>
          <li>Numéro de téléphone</li>
          <li>Adresse email (si fournie)</li>
          <li>Mot de passe (stocké de façon sécurisée et chiffrée)</li>
        </ul>

        <h3>2.2 Données de localisation</h3>
        <p>
          REDGO collecte des données de localisation dans les cas suivants :
        </p>
        <ul>
          <li>Lors de la définition d&apos;une adresse de livraison</li>
          <li>Lors de la réservation d&apos;un scooter taxi (départ et destination)</li>
          <li>Lors du suivi en temps réel d&apos;une commande active</li>
        </ul>
        <p>
          La localisation n&apos;est utilisée qu&apos;aux fins opérationnelles décrites ci-dessus.
        </p>

        <h3>2.3 Données de commande et de livraison</h3>
        <ul>
          <li>Historique des commandes passées</li>
          <li>Adresses de livraison</li>
          <li>Contenu du panier et préférences</li>
          <li>Évaluations et avis laissés sur le service</li>
          <li>Statut et suivi des livraisons</li>
        </ul>

        <h3>2.4 Données techniques</h3>
        <ul>
          <li>Identifiant de l&apos;appareil</li>
          <li>Version de l&apos;application</li>
          <li>Données de session et de connexion</li>
          <li>Journaux d&apos;erreurs à des fins de débogage</li>
        </ul>

        <h2>3. Informations transmises aux chauffeurs</h2>
        <p>
          Lorsqu&apos;une commande ou une réservation est assignée à un chauffeur REDGO, les informations 
          suivantes lui sont communiquées :
        </p>
        <ul>
          <li>Prénom du client</li>
          <li>Numéro de téléphone (pour contact direct)</li>
          <li>Adresse de livraison ou point de départ/destination</li>
          <li>Contenu de la commande (sans informations financières détaillées)</li>
        </ul>
        <p>
          Les chauffeurs sont tenus par des obligations de confidentialité et ne peuvent utiliser ces 
          informations qu&apos;aux fins de la prestation de service.
        </p>

        <h2>4. Finalités de traitement</h2>
        <p>Vos données sont traitées aux fins suivantes :</p>
        <ul>
          <li>Fourniture et gestion des services de livraison et de mobilité</li>
          <li>Attribution et suivi des commandes</li>
          <li>Communication avec vous concernant votre commande</li>
          <li>Amélioration de la qualité du service</li>
          <li>Support client</li>
          <li>Conformité légale et réglementaire</li>
          <li>Sécurité de la plateforme</li>
        </ul>

        <h2>5. Partage des données avec des tiers</h2>
        <p>
          REDGO ne vend pas vos données personnelles. Vos données peuvent être partagées avec :
        </p>
        <ul>
          <li>Les chauffeurs REDGO (dans le cadre de la réalisation de votre commande)</li>
          <li>Les restaurants et commerces partenaires (informations de commande uniquement)</li>
          <li>Prestataires techniques hébergeant l&apos;infrastructure REDGO [À CONFIRMER : liste des prestataires]</li>
          <li>Autorités compétentes en cas d&apos;obligation légale</li>
        </ul>

        <h2>6. Conservation des données</h2>
        <p>
          [À CONFIRMER : durée exacte de conservation des données personnelles par catégorie, 
          conformément à la réglementation tunisienne applicable]
        </p>
        <p>
          À titre indicatif, nous conservons vos données aussi longtemps que votre compte est actif 
          et pour une période raisonnable après sa suppression, nécessaire à nos obligations légales.
        </p>

        <h2>7. Sécurité des données</h2>
        <p>
          REDGO met en œuvre des mesures techniques et organisationnelles appropriées pour protéger 
          vos données personnelles contre tout accès non autorisé, modification, divulgation ou destruction.
        </p>
        <p>
          Les mots de passe sont chiffrés. Les données sensibles sont transmises via des connexions sécurisées (HTTPS).
        </p>

        <h2>8. Droits des utilisateurs</h2>
        <p>Conformément à la réglementation applicable, vous disposez des droits suivants :</p>
        <ul>
          <li><strong>Droit d&apos;accès</strong> : consulter les données que nous détenons vous concernant</li>
          <li><strong>Droit de rectification</strong> : corriger des données inexactes</li>
          <li><strong>Droit à la suppression</strong> : demander la suppression de votre compte et de vos données</li>
          <li><strong>Droit à la portabilité</strong> : recevoir vos données dans un format structuré</li>
          <li><strong>Droit d&apos;opposition</strong> : vous opposer à certains traitements</li>
        </ul>

        <h2>9. Suppression du compte et des données</h2>
        <p>
          Pour demander la suppression de votre compte et de vos données personnelles, vous pouvez :
        </p>
        <ul>
          <li>Envoyer un email à <a href="mailto:support@redgo.tn">support@redgo.tn</a> avec l&apos;objet &laquo;&nbsp;Suppression de compte&nbsp;&raquo;</li>
          <li>Contacter notre support au <a href="tel:+21650443951">+216 50 443 951</a></li>
          <li>Utiliser la fonctionnalité de suppression de compte dans l&apos;application (si disponible)</li>
        </ul>
        <p>
          Votre demande sera traitée dans un délai raisonnable [À CONFIRMER : délai exact]. 
          Certaines données peuvent être conservées pour des raisons légales ou de sécurité.
        </p>

        <h2>10. Cookies et technologies similaires</h2>
        <p>
          Notre site web peut utiliser des cookies essentiels au fonctionnement technique. 
          [À CONFIRMER : liste précise des cookies utilisés et finalités]
        </p>

        <h2>11. Modifications de la politique</h2>
        <p>
          REDGO se réserve le droit de modifier cette politique. En cas de modification substantielle, 
          les utilisateurs en seront informés via l&apos;application ou par email.
        </p>

        <h2>12. Contact</h2>
        <p>Pour toute question relative à cette politique de confidentialité :</p>
        <ul>
          <li>Email : <a href="mailto:support@redgo.tn">support@redgo.tn</a></li>
          <li>Téléphone : <a href="tel:+21650443951">+216 50 443 951</a></li>
          <li>Zone d&apos;opération : M&apos;Saken &amp; Messaadine, Tunisie</li>
        </ul>

        <div className="mt-8 p-5 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl">
          <p className="text-sm font-semibold text-[var(--foreground)] mb-2">
            🔒 Destinée à Google Play Console
          </p>
          <p className="text-sm text-[var(--foreground-secondary)]">
            Cette page est accessible publiquement à l&apos;adresse{' '}
            <strong>https://redgo.tn/privacy</strong> et peut être référencée dans Google Play Console 
            comme URL de politique de confidentialité de l&apos;application REDGO.
          </p>
        </div>
      </div>
    </div>
  )
}
