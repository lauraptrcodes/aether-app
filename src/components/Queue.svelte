<script>
    import { flip } from "svelte/animate";
    import { fade } from "svelte/transition";
    import QueueTrack from "./QueueTrack.svelte";
    import tracks from "$lib/tracks.json";
    import { onMount } from "svelte";

    export let currentTrackIndex;
    export let playCount;
    let genres = ["Techno", "Bounce", "Trance", "House"];
    let visibleGenres = [];
    let selectedGenres = [];

    function pickRandomGenres(array, count) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled.slice(0, count);
    }

    onMount(() => {
        visibleGenres = pickRandomGenres(genres, 3);
    });
    // Rotierendes Fenster über die komplette Tracklist, beginnend beim aktuellen Track.
    // "key" zählt unbegrenzt weiter (übersteht das Modulo-Wrapping von currentTrackIndex),
    // damit Svelte jeden Durchlauf als eigenen Listeneintrag erkennt und ihn beim
    // Entfernen/Hinzufügen korrekt animiert statt ihn einfach "umzubenennen".
    function toggleGenre(genre) {
        selectedGenres = selectedGenres.includes(genre)
            ? selectedGenres.filter((g) => g !== genre)
            : [...selectedGenres, genre];
    }
    
    $: filteredTracks = selectedGenres.length
        ? tracks.filter((track) => track.tags?.some((g) => selectedGenres.includes(g)))
        : tracks;
    $: visibleTracks = filteredTracks.length
        ? filteredTracks.map((_, offset) => {
            const track = filteredTracks[(currentTrackIndex + offset) % filteredTracks.length];
            return { ...track, key: playCount + offset };
        })
    : [];
</script>

<div class="aether-queue overflow-hidden">
    <div class="flex mt-4 mb-2">
        <div
            on:click={() => (selectedGenres = [])}
                class="px-2 py-1 mr-2 rounded-3xl border cursor-pointer text-xs {selectedGenres.length === 0
                    ? 'border-aether-salmon text-aether-salmon'
                    : 'border-aether-mid-gray text-aether-mid-gray hover:border-aether-white hover:text-aether-white'}"
            >your aether</div>
            {#each visibleGenres as tag}
                <div
                    on:click={() => toggleGenre(tag)}
                class="px-2 py-1 mr-2 rounded-3xl border cursor-pointer text-xs {selectedGenres.includes(tag)
                        ? 'border-aether-salmon text-aether-salmon'
                        : 'border-aether-mid-gray text-aether-mid-gray hover:border-aether-white hover:text-aether-white'}"
                >{tag}</div>
            {/each}
    </div>
    <div class="divide-y divide-aether-dark-gray">
        {#each visibleTracks as track, index (track.key)}
            <div
                animate:flip={{ duration: 500 }}
                out:fade={{ duration: 400 }}
                in:fade={{ duration: 400, delay: 400 }}
            >
                <QueueTrack
                    artist={track.artist}
                    title={track.title}
                    isCurrent={index === 0}
                />
            </div>
        {/each}
    </div>
</div>