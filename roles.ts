enum RoleType  {
    Citizen = "Горожанин",
    Outsider = "Аутсайдер",
    Minion = "Миньон",
    Daemon = "Демон",
    Traveller = "Странник"
}

enum Side {
    Good = "Мирные",
    Evil = "Злые"
}

enum RoleNames {
    Princess="Принцесса",
    Laundress="Прачка",
    Librarian="Библиотекарь"

}


function GetSide(roletype: RoleType): Side{
    switch (roletype) {
        case RoleType.Citizen:
        case RoleType.Outsider:
            return Side.Good
        case RoleType.Daemon:
        case RoleType.Minion:
            return Side.Evil
        default:
            throw new Error(`Неизвестный тип роли - ${roletype}`);
    }
}


class GameState {
    choosenByPrincess: number| undefined = undefined
}


class Role {
  name: string;
  role: RoleNames,
  roleType: RoleType;
  side: Side;
  isAlive: boolean = true;
  // Ability flags
  isFirstNightOnly: boolean = false;
  abilityOnceInGame: boolean = false;
  abilityEveryNight: boolean = false;
  isManualAbility: boolean = true;
  abilityUsed: boolean = false;
  // Description & priority
  description: string;
  priority: number;
  // States
  isPoisoned: boolean = false;
  isDrinker: boolean = false;
  allowToKill: boolean = false;

  constructor(
    name: string,
    rolename: RoleNames,
    roleType: RoleType,
    side: Side,
    description: string,
    priority: number,
    options?: {
      isFirstNightOnly?: boolean;
      abilityOnceInGame?: boolean;
      abilityEveryNight?: boolean;
      isManualAbility?: boolean;
      isPoisoned?: boolean;
      isDrinker?: boolean;
      allowToKill?: boolean;
    }
  ) {
    this.name = name;
    this.role= rolename
    this.roleType = roleType;
    this.side = side;
    this.description = description;
    this.priority = priority;

    // Apply optional properties
    if (options) {
      this.isFirstNightOnly = options.isFirstNightOnly ?? this.isFirstNightOnly;
      this.abilityOnceInGame = options.abilityOnceInGame ?? this.abilityOnceInGame;
      this.abilityEveryNight = options.abilityEveryNight ?? this.abilityEveryNight;
      this.isManualAbility = options.isManualAbility ?? this.isManualAbility;
      this.isPoisoned = options.isPoisoned ?? this.isPoisoned;
      this.isDrinker = options.isDrinker ?? this.isDrinker;
      this.allowToKill = options.allowToKill ?? this.allowToKill;
    }
  }

  // === Ability Management ===
  useAbility(): void {
    if (this.abilityOnceInGame && this.abilityUsed) {
      throw new Error("Ability can be used only once per game!");
    }
    this.abilityUsed = true;
  }

  resetAbility(force=false): void {
    if (force){
     this.abilityUsed = false;   
    }
    if (this.abilityEveryNight){
        this.abilityUsed = false;
    }    
  }

  canUseAbility(): boolean {
    return !this.abilityOnceInGame || !this.abilityUsed;
  }

  // === Lifecycle Methods ===
  kill(): void {
    this.isAlive = false;
  }

  revive(): void {
    this.isAlive = true;
  }

  poison(): void {
    this.isPoisoned = true;
  }

  curePoison(): void {
    this.isPoisoned = false;
  }

  // === Night Processing ===
  processFirstNight(): void {
    if (!this.isAlive) return;
    if (this.isFirstNightOnly && this.canUseAbility()) {
      // Custom logic for first night ability
      this.useAbility();
    }
  }

  processNight(): void {
    if (!this.isAlive) return;
    if (this.abilityEveryNight && this.canUseAbility()) {
      // Custom logic for nightly ability
      this.useAbility();
    }
  }

  // === Helper Methods ===
  toString(): string {
    return `${this.name} (${this.roleType}, ${this.side}) - ${this.description}`;
  }
}

class Game {
    players: Role[]
    state: GameState

    constructor(players: Role[], state: GameState){
        this.players = players
        this.state = state
    }

    processFirstNight(){
        for (const role of this.players) {
            if (!role.canUseAbility()){
                continue
            }
            switch (role.role) {
                case RoleNames.Princess:
                    
                    break;
            
                default:
                    break;
            }
        }
    }

    processVoting(){

    }
}

const player = new Princess()
console.log(player)