import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import VideoStudio from "@/components/site/studio/VideoStudio";

export const Route = createFileRoute("/_site/video-studio")({
  head: () => ({
    meta: [
      { title: "Video Clip Generator | ILEYS Academy" },
      {
        name: "description",
        content:
          "Turn a written scene into a short school video clip. Choose a style, a shape and an optional reference image, then download the MP4.",
      },
    ],
  }),
  component: VideoStudioPage,
});

function VideoStudioPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Creative studio"
        title="Video clip generator"
        intro="Describe a scene from school life, pick a look, and render a short clip for the website, social media or a class project."
      />
      <section className="site-section">
        <div className="site-container">
          <VideoStudio />
        </div>
      </section>
    </>
  );
}