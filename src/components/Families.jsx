import { useLang } from '@/lib/i18n'
import { themeArt } from '@/lib/assets'

export default function Families({ details }) {
  const { t } = useLang()
  const fam = details.families
  return (
    <section className="rp-section rp-families" id="families">
      <img className="rp-art" src={themeArt.familiesBg} alt="" draggable={false} />
      <div className="rp-families__inner">
        <h2 className="rp-heading rp-families__heading">{t(fam.heading)}</h2>
        <div className="rp-fam">
          <p className="rp-fam__name">{t(fam.groom.name)}</p>
          <p className="rp-fam__parents">{t(fam.groom.parents)}</p>
          <p className="rp-fam__line">{t(fam.groom.line)}</p>
        </div>
        <p className="rp-fam__amp" aria-hidden="true">&</p>
        <div className="rp-fam">
          <p className="rp-fam__name">{t(fam.bride.name)}</p>
          <p className="rp-fam__parents">{t(fam.bride.parents)}</p>
          <p className="rp-fam__line">{t(fam.bride.line)}</p>
        </div>
      </div>
    </section>
  )
}
