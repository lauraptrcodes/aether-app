<script lang="ts">
    import { enhance } from '$app/forms';
    import Button from '../../components/Button.svelte';
    import Pill from '../../components/Pill.svelte';
    import ArtistSearch from '../../components/ArtistSearch.svelte';
    import type { ActionData, PageData } from './$types';

    export let data: PageData;
    export let form: ActionData;
    let loading = false;
    let inputAppearenceClass = "w-full px-3.5 bg-aether-dark-gray text-aether-mid-gray focus:outline-2 focus:-outline-offset-2 focus:outline-aether-white text-aether-white";

    let genres: string[] = [];
    let genreInput: string = form?.genre ?? '';

    function addGenre() {
        const genre = genreInput.trim();
        if (!genre || genres.includes(genre)) return;
        genres = [...genres, genre];
        genreInput = '';
    }
</script>

<div class="max-w-3xl mx-auto px-8">
    <h2 class="text-2xl py-2">Artist & Track hinzufügen</h2>
    <div class="flex flex-wrap sm:justify-start justify-center gap-8 w-full">
        <div class="position-sticky flex justify-center align-middle basis-1/3 shrink-0 self-start min-w-40  aspect-square rounded-xl bg-aether-dark-gray
                    hover:border-2 border-aether-white inset-0 relative">
            <p class="absolute top-1/2 -translate-y-1/2 -rotate-45">choose your cover</p>
        </div>
        <form
        method="POST"
        use:enhance={() => {
            loading = true;
            return async ({ update }) => {
            await update(); // setzt `form` und leert das Formular bei Erfolg
            loading = false;
            };
        }}
        class="flex-1 min-w-60"
        >
            <div class="grid grid-cols-1 gap-y-6">
                <div>
                    <label for="tracktitle" class="text-xs text-aether-white mb-1 block">Title</label>
                    <input id="tracktitle" name="title" value={form?.title ?? ''} required 
                        class={inputAppearenceClass}/>
                </div>
                
                <div>
                    <label for="trackgenres" class="text-xs text-aether-white mb-1 block">Genres</label>
                    <div class="flex pb-2">
                        <input id="trackgenres" name="genre" bind:value={genreInput} placeholder="Genre (optional)"
                        class="mr-2 {inputAppearenceClass}"/>
                        <Button icon="add" on:clicked={addGenre}></Button>
                    </div>
                    <div class="flex flex-wrap">
                        {#each genres as genre}
                            <Pill>{genre}</Pill>
                        {/each}
                    </div>
                </div>
                <div>
                    <label for="trackartist" class="text-xs text-aether-white mb-1 block">Artists</label>
                    <!-- Neu aufbauen nach jedem Submit: leer bei Erfolg, Auswahl wiederhergestellt bei Fehler -->
                    {#key form}
                        <ArtistSearch id="trackartist" artists={data.artists} initialId={form?.artistId}
                            inputClass={inputAppearenceClass}/>
                    {/key}
                </div>

            <div class="group relative justify-self-center overflow-hidden rounded-md p-0.5">
                <!-- rotierender Verlauf, nur der 1px-Rand bleibt sichtbar -->
                <div class="pointer-events-none absolute left-1/2 top-1/2 -ml-[150%] -mt-[150%] aspect-square w-[300%]
                            bg-[conic-gradient(transparent_0deg_290deg,#ff7a77_360deg)]
                            animate-spin [animation-duration:2.5s]
                            opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

                <div class="relative rounded-[5px] bg-aether-bg-dark">
                    <Button type="submit" disabled={loading} buttonText={loading ? 'Speichere…' : 'Track anlegen'} />
                </div>
            </div>
        </div>
            
        </form>

        {#if form?.error}<p style="color: red">{form.error}</p>{/if}
        {#if form?.success}<p>Track „{form.track.title}" angelegt (ID {form.track.id})</p>{/if}
    </div>
    

</div>