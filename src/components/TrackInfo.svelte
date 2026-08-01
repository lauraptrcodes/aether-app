<script>
    import { onMount } from "svelte";
    import { onDestroy } from "svelte";
    import Button from "./Button.svelte";
    import Icon from "./Icon.svelte";

    export let track;
    let infoIsOpen = false;
    let interval = null;
    export let paused;
    let timeElapsed = 0;
    export let trackDuration;
    let tailwindClasses = 'fill-none stroke-aether-salmon';

    $: remainingTime = trackDuration - timeElapsed;

    let emptyProgressBarWidth;
    $: progressBarWidth = emptyProgressBarWidth ? emptyProgressBarWidth / trackDuration * timeElapsed : 0;
    //$: console.log(progressBarWidth);
    function formatTime(seconds) {
        const totalSeconds = Math.max(0, Math.round(seconds || 0));
        const minutes = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${minutes}:${secs.toString().padStart(2, "0")}`;
    }
    $: formattedRemainingTime = formatTime(remainingTime);
    let infoOpenClass = infoIsOpen ? "w-24 rounded-lg" : "w-full";
    let infoTextClass = "opacity-0";

    function toggleInfoOpen() {
        infoIsOpen = !infoIsOpen;
        infoOpenClass = infoIsOpen ? "w-24 rounded-lg m-2" : "w-full";
        infoTextClass = infoIsOpen ? "opacity-100" : "opacity-0";
    }
/*
    function initTimeline(){
        interval = setInterval(() => {
            if(!trackDuration || paused) {
                return;
            }
            timeElapsed += 1;
            if(remainingTime <= 0){
                console.log('ended');
                clearInterval(interval);
                timeElapsed = 1;
                progressBarWidth = 0;
            }
        }, 1000);        
    }

    onMount(() => {
        interval = setInterval(() => {
            if(!trackDuration || paused) {
                return;
            }
            timeElapsed += 1;
            if(remainingTime <= 0){
                console.log('ended');
                clearInterval(interval);
                timeElapsed = 0;
                progressBarWidth = 0;
            }
        }, 1000)
    });*/
    function startTimeline() {
        clearInterval(interval);
        interval = setInterval(() => {
            if (!trackDuration || paused) {
                return;
            }
            timeElapsed += 1;
            if (timeElapsed >= trackDuration) {
                clearInterval(interval);
            }
        }, 1000);
    }

    // Läuft bei jedem neuen Track (neue Objekt-Referenz aus tracks[currentTrackIndex])
    // und setzt die Zeitachse zurück + startet das Intervall neu.
    $: if (track) {
        timeElapsed = 0;
        startTimeline();
    }

    onMount(()=>{
        
    });
    onDestroy(() => clearInterval(interval));
</script>

<div
    class="relative aether-trackinfo overflow-hidden h-5/6 rounded-lg border-aether-dark-gray"
>
    <div class="absolute h-24 w-full flex justify-end m-2">
        <div class="mr-6 self-center align-middle text-right transition-all duration-700 {infoTextClass}">
            <p>
                {track.title} <br />
                <span class="text-aether-salmon">{track.artist}</span>
            </p>
        </div>
    </div>
    <div class="aether-trackinfo-cover aspect-square p-2 relative">
        <div
            class="absolute top-0 left-0 rounded-none transition-all ease-in-out duration-500 {infoOpenClass}"
        >
            <img
                src={track.trackImg}
                class="absolute object-center object-cover w-full aspect-square blur-3xl z-0"
            />

            <img
                src={track.trackImg}
                class="absolute object-center object-cover z-10  w-full aspect-square transition-all {infoIsOpen
                    ? 'rounded-lg'
                    : 'rounded-none'}"
            />
        </div>
        <div
            class="absolute top-24 left-0 mx-2 mt-8 transition-all duration-700 {infoTextClass}"
        >
            <div class="flex mt-4 mb-2">
                {#each track.tags as tag}
                    <div class="px-2 py-1 mr-2 rounded-3xl border-aether-mid-gray border text-aether-mid-gray text-xs">{tag}</div>
                {/each}
            </div>
            <p class="text-aether-mid-gray">
                A text about the making of the song and the interpret - perhaps
                links to find the interpret elsewhere
            </p>
            <div class="flex  mx-2 mt-4">
                <Icon iconName="cd" tailwindClasses={tailwindClasses}></Icon>
                <a class="text-aether-salmon decoration-aether-salmon underline ml-2">Link to music</a>
            </div>
            <div class="flex  mx-2 mt-4">
                <Icon iconName="ticket" tailwindClasses={tailwindClasses}></Icon>
                <div class="mx-2">
                    <a href="#" class="text-aether-salmon hover:underline ml-2">Big Festival, <br>
                        31.07.2026, 18Uhr <br>
                        C2Ost Club, 3km away from you
                    </a>
                </div>
            </div>

        </div>        
    </div>
    <!--timeline-->
    <div class="w-full">
        <div class="w-full h-2 bg-aether-dark-gray z-50" bind:clientWidth={emptyProgressBarWidth}>
            <div class="h-full bg-aether-salmon transition-all duration-1000 ease-in-out" style="width: {progressBarWidth}px">

            </div>
        </div>
        <p class="text-aether-white text-right m-2">
            - {formattedRemainingTime} 
        </p>
    </div>
    <div
        class="aether-trackinfo-description p-4 flex justify-between"
    >
        <p class="transition-all duration-500 {infoIsOpen
            ? 'opacity-0'
            : 'opacity-100'}">
            {track.title} <br />
            <span class="text-aether-salmon">{track.artist}</span>
        </p>
        <Button icon="info" appearance="skeleton" on:clicked={toggleInfoOpen} />
    </div>
</div>
