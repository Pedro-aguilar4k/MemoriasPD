"use client"

import { useState, useEffect } from "react"
import { NetflixIntro } from "@/components/netflix-intro"
import { NetflixHero } from "@/components/netflix-hero"
import { SynopsisSection } from "@/components/synopsis-section"
import { SeriesStatus } from "@/components/series-status"
import { SeasonRow } from "@/components/season-row"
import { EpisodeModal } from "@/components/episode-modal"
import { PhotoExtras } from "@/components/photo-extras"
import { FinalSection } from "@/components/final-section"
import { SeasonManagerModal } from "@/components/season-manager-modal"
import { EditorLoginButton } from "@/components/editor-login-button"
import { UserInfoHeader } from "@/components/user-info-header"
import { useSeasons } from "@/hooks/use-seasons"
import { usePhotoGallery } from "@/hooks/use-photo-gallery"
import { checkStorageVersion } from "@/lib/storage-version"

export default function Home() {
  const [showIntro, setShowIntro] = useState(true)
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<string | null>(null)
  const [showSeasonManager, setShowSeasonManager] = useState(false)

  useEffect(() => {
    checkStorageVersion()
  }, [])

  const { seasons, addEpisode, deleteEpisode, addSeason, updateEpisode, updateSeason, deleteSeason } = useSeasons()
  const { photos, addPhoto, deletePhoto } = usePhotoGallery()

  const totalEpisodes = seasons.reduce((sum, season) => sum + season.episodes.length, 0)

  const selectedEpisode = selectedEpisodeId
    ? seasons.flatMap((s) => s.episodes).find((ep) => ep.id === selectedEpisodeId) || null
    : null

  if (showIntro) {
    return <NetflixIntro onComplete={() => setShowIntro(false)} />
  }

  return (
    <main className="min-h-screen bg-[#0B0B0F]">
      <UserInfoHeader />
      <NetflixHero />
      <SynopsisSection />
      <SeriesStatus
        seasonCount={seasons.length}
        episodeCount={totalEpisodes}
        onManageSeasons={() => setShowSeasonManager(true)}
      />

      <div id="seasons" className="space-y-4 md:space-y-8 py-6 md:py-8">
        {seasons.map((season, index) => (
          <SeasonRow
            key={index}
            season={season}
            seasonIndex={index}
            onEpisodeClick={setSelectedEpisodeId}
            onAddEpisode={addEpisode}
            onDeleteEpisode={deleteEpisode}
          />
        ))}
      </div>

      <PhotoExtras photos={photos} onAddPhoto={addPhoto} onDeletePhoto={deletePhoto} />
      <FinalSection />

      <EpisodeModal
        episode={selectedEpisode}
        onClose={() => setSelectedEpisodeId(null)}
        onUpdateEpisode={updateEpisode}
      />

      {showSeasonManager && (
        <SeasonManagerModal
          seasons={seasons}
          onClose={() => setShowSeasonManager(false)}
          onUpdateSeason={updateSeason}
          onDeleteSeason={deleteSeason}
          onAddSeason={addSeason}
        />
      )}

      <EditorLoginButton />
    </main>
  )
}
