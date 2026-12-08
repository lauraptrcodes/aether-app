<script lang="ts">
    type Artist = { id: number; name: string };

    export let artists: Artist[] = [];
    export let initialId: number | null | undefined = null;
    export let inputClass = '';
    export let id = 'artist-search';

    const listboxId = `${id}-listbox`;
    const MAX_RESULTS = 8;

    let selected: Artist | null = artists.find((a) => a.id === initialId) ?? null;
    let query = selected?.name ?? '';
    let open = false;
    let activeIndex = -1;

    $: matches = query.trim()
        ? artists
              .filter((a) => a.name.toLowerCase().includes(query.trim().toLowerCase()))
              .slice(0, MAX_RESULTS)
        : [];

    function handleInput() {
        // Eingabe passt nicht mehr zwingend zur Auswahl → Auswahl verwerfen
        selected = null;
        open = true;
        activeIndex = -1;
    }

    function select(artist: Artist) {
        selected = artist;
        query = artist.name;
        open = false;
        activeIndex = -1;
    }

    function handleKeydown(event: KeyboardEvent) {
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                open = true;
                if (matches.length) activeIndex = (activeIndex + 1) % matches.length;
                break;
            case 'ArrowUp':
                event.preventDefault();
                if (matches.length) activeIndex = (activeIndex - 1 + matches.length) % matches.length;
                break;
            case 'Enter':
                if (open && matches.length) {
                    event.preventDefault();
                    select(matches[activeIndex >= 0 ? activeIndex : 0]);
                }
                break;
            case 'Escape':
                open = false;
                activeIndex = -1;
                break;
        }
    }
</script>

<div class="relative">
    <input
        {id}
        type="text"
        autocomplete="off"
        placeholder="Artist suchen…"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open && query.trim() !== ''}
        aria-controls={listboxId}
        aria-activedescendant={activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined}
        bind:value={query}
        on:input={handleInput}
        on:focus={() => (open = true)}
        on:blur={() => (open = false)}
        on:keydown={handleKeydown}
        class={inputClass}
    />
    <input type="hidden" name="artistId" value={selected?.id ?? ''} />

    {#if open && query.trim()}
        <ul
            id={listboxId}
            role="listbox"
            class="absolute z-10 mt-1 w-full max-h-60 overflow-auto rounded-md bg-aether-dark-gray text-sm shadow-lg"
        >
            {#each matches as artist, i (artist.id)}
                <li
                    id="{id}-option-{i}"
                    role="option"
                    aria-selected={i === activeIndex}
                    class="px-3.5 py-2 cursor-pointer text-aether-white
                        {i === activeIndex ? 'text-aether-salmon' : 'hover:text-aether-salmon'}"
                    on:mousedown|preventDefault={() => select(artist)}
                    on:mouseenter={() => (activeIndex = i)}
                >
                    {artist.name}
                </li>
            {:else}
                <li class="px-3.5 py-2 text-aether-mid-gray">Kein Artist gefunden</li>
            {/each}
        </ul>
    {/if}
</div>
