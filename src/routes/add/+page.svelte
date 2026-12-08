<script lang="ts">
    import { enhance } from '$app/forms';
    import Button from '../../components/Button.svelte';
    import Pill from '../../components/Pill.svelte';
    import ArtistSearch from '../../components/ArtistSearch.svelte';
    import type { ActionData, PageData } from './$types';

    export let data: PageData;
    export let form: ActionData;
    let loading = false;
    let inputAppearenceClass = "px-3.5 bg-aether-dark-gray text-aether-mid-gray focus:outline-2 focus:-outline-offset-2 focus:outline-aether-white text-aether-white";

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
    <form
    method="POST"
    use:enhance={() => {
        loading = true;
        return async ({ update }) => {
        await update(); // setzt `form` und leert das Formular bei Erfolg
        loading = false;
        };
    }}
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
                <div class="flex">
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

        <Button type="submit" disabled={loading} buttonText={loading ? 'Speichere…' : 'Track anlegen'}></Button>
        </div>
        
    </form>

    {#if form?.error}<p style="color: red">{form.error}</p>{/if}
    {#if form?.success}<p>Track „{form.track.title}" angelegt (ID {form.track.id})</p>{/if}

</div>