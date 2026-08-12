<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\BlueprintFramework\Extensions\mcserverversion;

Route::get('/servers/{server}/version', [mcserverversion\VersionController::class, 'version']);
