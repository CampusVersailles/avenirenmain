import Block from "@/components/Block/Block"
import FichePratiqueDetail from "@/components/Ressources/FichePratiqueDetail"
import { FichePratiqueDetailStrapi } from "@/strapi/ressources"

const FichePratiquePage = ({
  fiche,
  noDownload,
  type,
}: {
  fiche: FichePratiqueDetailStrapi
  noDownload?: boolean
  type: string
}) => {
  return (
    <Block>
      <FichePratiqueDetail fiche={fiche} noDownload={noDownload} type={type} />
    </Block>
  )
}

export default FichePratiquePage
