import type { Story } from '../types/story';
import { useSceneNavigation } from '../hooks/useSceneNavigation';
import { SceneDisplay } from './SceneDisplay';
import { Navigation } from './Navigation';

interface NovelReaderProps {
  story: Story;
  onNewStory: () => void;
}

export function NovelReader({ story, onNewStory }: NovelReaderProps) {
  const {
    currentScene,
    next,
    previous,
    hasNext,
    hasPrevious,
  } = useSceneNavigation(story.scenes.length);

  const currentSceneData = story.scenes[currentScene];

  if (!currentSceneData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <p className="text-white">Scene not found</p>
      </div>
    );
  }

  return (
    <div>
      <SceneDisplay
        scene={currentSceneData}
        storyTitle={story.title}
      />
      <Navigation
        currentScene={currentScene}
        totalScenes={story.scenes.length}
        onPrevious={previous}
        onNext={next}
        onNewStory={onNewStory}
        hasPrevious={hasPrevious}
        hasNext={hasNext}
      />
    </div>
  );
}
